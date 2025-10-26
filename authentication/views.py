from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth import get_user_model
from django.utils import timezone
from django.views.decorators.csrf import csrf_exempt, ensure_csrf_cookie
from django.utils.decorators import method_decorator
from django.middleware.csrf import get_token
import json
import logging

from .models import UserSession, SecurityEvent
from .serializers import UserSerializer, UserRegistrationSerializer

User = get_user_model()
logger = logging.getLogger('security')

@api_view(['POST'])
@permission_classes([AllowAny])
def register_user(request):
    """
    User registration endpoint
    Maintains compatibility with existing frontend
    """
    try:
        serializer = UserRegistrationSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            
            # Log security event
            SecurityEvent.objects.create(
                user=user,
                event_type='USER_REGISTERED',
                ip_address=get_client_ip(request),
                user_agent=request.META.get('HTTP_USER_AGENT', ''),
                details={'registration_method': 'email'}
            )
            
            # Auto-login after registration
            login(request, user)
            
            return Response({
                'success': True,
                'user': UserSerializer(user).data,
                'message': 'Registration successful'
            }, status=status.HTTP_201_CREATED)
        
        return Response({
            'success': False,
            'errors': serializer.errors
        }, status=status.HTTP_400_BAD_REQUEST)
        
    except Exception as e:
        logger.error(f'Registration failed: {e}')
        return Response({
            'success': False,
            'message': 'Registration failed'
        }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


@api_view(['POST'])
@permission_classes([AllowAny])
def login_user(request):
    """
    User login endpoint with security features
    """
    try:
        email = request.data.get('email')
        password = request.data.get('password')
        
        if not email or not password:
            return Response({
                'success': False,
                'message': 'Email and password required'
            }, status=status.HTTP_400_BAD_REQUEST)
        
        # Check if user exists and account is not locked
        try:
            user = User.objects.get(email=email)
            if user.is_account_locked():
                SecurityEvent.objects.create(
                    user=user,
                    event_type='LOGIN_FAILURE',
                    ip_address=get_client_ip(request),
                    user_agent=request.META.get('HTTP_USER_AGENT', ''),
                    details={'reason': 'Account locked'}
                )
                return Response({
                    'success': False,
                    'message': 'Account is temporarily locked'
                }, status=status.HTTP_423_LOCKED)
        except User.DoesNotExist:
            # Log failed attempt for non-existent user
            SecurityEvent.objects.create(
                event_type='LOGIN_FAILURE',
                ip_address=get_client_ip(request),
                user_agent=request.META.get('HTTP_USER_AGENT', ''),
                details={'reason': 'User not found', 'email': email}
            )
            return Response({
                'success': False,
                'message': 'Invalid credentials'
            }, status=status.HTTP_401_UNAUTHORIZED)
        
        # Authenticate user
        authenticated_user = authenticate(request, username=email, password=password)
        
        if authenticated_user:
            # Reset failed attempts on successful login
            user.failed_login_attempts = 0
            user.last_login_ip = get_client_ip(request)
            user.save()
            
            # Login user
            login(request, authenticated_user)
            
            # Create session record
            create_user_session(request, authenticated_user)
            
            # Log successful login
            SecurityEvent.objects.create(
                user=authenticated_user,
                event_type='LOGIN_SUCCESS',
                ip_address=get_client_ip(request),
                user_agent=request.META.get('HTTP_USER_AGENT', ''),
                details={'login_method': 'password'}
            )
            
            return Response({
                'success': True,
                'user': UserSerializer(authenticated_user).data,
                'message': 'Login successful'
            })
        
        else:
            # Handle failed login
            user.failed_login_attempts += 1
            if user.failed_login_attempts >= 5:
                user.lock_account()
                logger.warning(f'Account locked for user {user.email} after 5 failed attempts')
            user.save()
            
            SecurityEvent.objects.create(
                user=user,
                event_type='LOGIN_FAILURE',
                ip_address=get_client_ip(request),
                user_agent=request.META.get('HTTP_USER_AGENT', ''),
                details={'reason': 'Invalid password', 'attempts': user.failed_login_attempts}
            )
            
            return Response({
                'success': False,
                'message': 'Invalid credentials'
            }, status=status.HTTP_401_UNAUTHORIZED)
            
    except Exception as e:
        logger.error(f'Login failed: {e}')
        return Response({
            'success': False,
            'message': 'Login failed'
        }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def logout_user(request):
    """
    User logout endpoint
    """
    try:
        # Log logout event
        SecurityEvent.objects.create(
            user=request.user,
            event_type='LOGOUT',
            ip_address=get_client_ip(request),
            user_agent=request.META.get('HTTP_USER_AGENT', ''),
            details={'logout_method': 'manual'}
        )
        
        # Deactivate session
        try:
            session = UserSession.objects.get(
                user=request.user,
                session_key=request.session.session_key,
                is_active=True
            )
            session.is_active = False
            session.save()
        except UserSession.DoesNotExist:
            pass
        
        logout(request)
        
        return Response({
            'success': True,
            'message': 'Logout successful'
        })
        
    except Exception as e:
        logger.error(f'Logout failed: {e}')
        return Response({
            'success': False,
            'message': 'Logout failed'
        }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_current_user(request):
    """
    Get current user information
    """
    return Response({
        'success': True,
        'user': UserSerializer(request.user).data
    })


@api_view(['POST'])
@permission_classes([AllowAny])
def create_anonymous_user(request):
    """
    Create anonymous user for privacy-focused users
    """
    try:
        # Create anonymous user
        username = f"anon_{timezone.now().strftime('%Y%m%d_%H%M%S')}_{User.objects.count()}"
        user = User.objects.create_user(
            username=username,
            email=f"{username}@anonymous.local",
            is_anonymous_user=True,
            display_name="Anonymous User"
        )
        
        # Auto-login anonymous user
        login(request, user)
        
        # Log anonymous user creation
        SecurityEvent.objects.create(
            user=user,
            event_type='ANONYMOUS_USER_CREATED',
            ip_address=get_client_ip(request),
            user_agent=request.META.get('HTTP_USER_AGENT', ''),
            details={'user_type': 'anonymous'}
        )
        
        return Response({
            'success': True,
            'user': UserSerializer(user).data,
            'message': 'Anonymous user created'
        })
        
    except Exception as e:
        logger.error(f'Anonymous user creation failed: {e}')
        return Response({
            'success': False,
            'message': 'Failed to create anonymous user'
        }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


def create_user_session(request, user):
    """
    Create user session record for tracking
    """
    try:
        # Generate device fingerprint
        user_agent = request.META.get('HTTP_USER_AGENT', '')
        ip_address = get_client_ip(request)
        device_fingerprint = f"{ip_address}_{hash(user_agent)}"
        
        # Create session record
        UserSession.objects.create(
            user=user,
            session_key=request.session.session_key,
            ip_address=ip_address,
            user_agent=user_agent,
            device_fingerprint=device_fingerprint,
            expires_at=timezone.now() + timezone.timedelta(minutes=30),
            login_method='password'
        )
        
    except Exception as e:
        logger.error(f'Failed to create session record: {e}')


def get_client_ip(request):
    """Get client IP address"""
    # Handle both DRF Request and Django HttpRequest
    if hasattr(request, '_request'):
        # DRF Request object
        meta = request._request.META
    else:
        # Django HttpRequest object
        meta = request.META
        
    x_forwarded_for = meta.get('HTTP_X_FORWARDED_FOR')
    if x_forwarded_for:
        ip = x_forwarded_for.split(',')[0]
    else:
        ip = meta.get('REMOTE_ADDR', '127.0.0.1')
    return ip


from rest_framework import viewsets
from rest_framework.decorators import action

class UserViewSet(viewsets.ReadOnlyModelViewSet):
    """
    ViewSet for user management - read-only for security
    """
    queryset = User.objects.filter(is_active=True)
    serializer_class = UserSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        # Users can only see their own profile
        if self.request.user.is_staff:
            return User.objects.filter(is_active=True)
        return User.objects.filter(id=self.request.user.id)
    
    @action(detail=False, methods=['get'])
    def me(self, request):
        """Get current user profile"""
        serializer = self.get_serializer(request.user)
        return Response(serializer.data)

class RegisterView(APIView):
    """User registration view"""
    permission_classes = [AllowAny]
    
    def post(self, request):
        try:
            serializer = UserRegistrationSerializer(data=request.data)
            if serializer.is_valid():
                user = serializer.save()
                
                # Log security event
                SecurityEvent.objects.create(
                    user=user,
                    event_type='USER_REGISTERED',
                    ip_address=get_client_ip(request),
                    user_agent=request.META.get('HTTP_USER_AGENT', ''),
                    details={'registration_method': 'email'}
                )
                
                # Auto-login after registration
                login(request._request, user)
                
                return Response({
                    'success': True,
                    'user': UserSerializer(user).data,
                    'message': 'Registration successful'
                }, status=status.HTTP_201_CREATED)
            
            return Response({
                'success': False,
                'errors': serializer.errors
            }, status=status.HTTP_400_BAD_REQUEST)
            
        except Exception as e:
            logger.error(f'Registration failed: {e}')
            return Response({
                'success': False,
                'message': 'Registration failed'
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


class LoginView(APIView):
    """User login view"""
    permission_classes = [AllowAny]
    
    def post(self, request):
        try:
            email = request.data.get('email')
            password = request.data.get('password')
            
            if not email or not password:
                return Response({
                    'success': False,
                    'message': 'Email and password required'
                }, status=status.HTTP_400_BAD_REQUEST)
            
            # Check if user exists and account is not locked
            try:
                user = User.objects.get(email=email)
                if user.is_account_locked():
                    SecurityEvent.objects.create(
                        user=user,
                        event_type='LOGIN_FAILURE',
                        ip_address=get_client_ip(request),
                        user_agent=request.META.get('HTTP_USER_AGENT', ''),
                        details={'reason': 'Account locked'}
                    )
                    return Response({
                        'success': False,
                        'message': 'Account is temporarily locked'
                    }, status=status.HTTP_423_LOCKED)
            except User.DoesNotExist:
                # Log failed attempt for non-existent user
                SecurityEvent.objects.create(
                    event_type='LOGIN_FAILURE',
                    ip_address=get_client_ip(request),
                    user_agent=request.META.get('HTTP_USER_AGENT', ''),
                    details={'reason': 'User not found', 'email': email}
                )
                return Response({
                    'success': False,
                    'message': 'Invalid credentials'
                }, status=status.HTTP_401_UNAUTHORIZED)
            
            # Authenticate user
            authenticated_user = authenticate(request._request, username=email, password=password)
            
            if authenticated_user:
                # Reset failed attempts on successful login
                user.failed_login_attempts = 0
                user.last_login_ip = get_client_ip(request)
                user.save()
                
                # Login user
                login(request._request, authenticated_user)
                
                # Create session record
                create_user_session(request, authenticated_user)
                
                # Log successful login
                SecurityEvent.objects.create(
                    user=authenticated_user,
                    event_type='LOGIN_SUCCESS',
                    ip_address=get_client_ip(request),
                    user_agent=request.META.get('HTTP_USER_AGENT', ''),
                    details={'login_method': 'password'}
                )
                
                return Response({
                    'success': True,
                    'user': UserSerializer(authenticated_user).data,
                    'message': 'Login successful'
                })
            
            else:
                # Handle failed login
                user.failed_login_attempts += 1
                if user.failed_login_attempts >= 5:
                    user.lock_account()
                    logger.warning(f'Account locked for user {user.email} after 5 failed attempts')
                user.save()
                
                SecurityEvent.objects.create(
                    user=user,
                    event_type='LOGIN_FAILURE',
                    ip_address=get_client_ip(request),
                    user_agent=request.META.get('HTTP_USER_AGENT', ''),
                    details={'reason': 'Invalid password', 'attempts': user.failed_login_attempts}
                )
                
                return Response({
                    'success': False,
                    'message': 'Invalid credentials'
                }, status=status.HTTP_401_UNAUTHORIZED)
                
        except Exception as e:
            logger.error(f'Login failed: {e}')
            return Response({
                'success': False,
                'message': 'Login failed'
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


class LogoutView(APIView):
    """User logout view"""
    permission_classes = [IsAuthenticated]
    
    def post(self, request):
        try:
            # Log logout event
            SecurityEvent.objects.create(
                user=request.user,
                event_type='LOGOUT',
                ip_address=get_client_ip(request),
                user_agent=request.META.get('HTTP_USER_AGENT', ''),
                details={'logout_method': 'manual'}
            )
            
            # Deactivate session
            try:
                session = UserSession.objects.get(
                    user=request.user,
                    session_key=request.session.session_key,
                    is_active=True
                )
                session.is_active = False
                session.save()
            except UserSession.DoesNotExist:
                pass
            
            logout(request._request)
            
            return Response({
                'success': True,
                'message': 'Logout successful'
            })
            
        except Exception as e:
            logger.error(f'Logout failed: {e}')
            return Response({
                'success': False,
                'message': 'Logout failed'
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


class ProfileView(APIView):
    """User profile view"""
    permission_classes = [IsAuthenticated]
    
    def get(self, request):
        return get_profile(request)
    
    def put(self, request):
        return update_profile(request)


class ChangePasswordView(APIView):
    """Change password view"""
    permission_classes = [IsAuthenticated]
    
    def post(self, request):
        return change_password(request)


class DeleteAccountView(APIView):
    """Delete account view"""
    permission_classes = [IsAuthenticated]
    
    def delete(self, request):
        return delete_account(request)


class AnonymousUserView(APIView):
    """Create anonymous user view"""
    permission_classes = [AllowAny]
    
    def post(self, request):
        try:
            # Create anonymous user
            username = f"anon_{timezone.now().strftime('%Y%m%d_%H%M%S')}_{User.objects.count()}"
            user = User.objects.create_user(
                username=username,
                email=f"{username}@anonymous.local",
                is_anonymous_user=True,
                display_name="Anonymous User"
            )
            
            # Auto-login anonymous user
            login(request._request, user)
            
            # Log anonymous user creation
            SecurityEvent.objects.create(
                user=user,
                event_type='ANONYMOUS_USER_CREATED',
                ip_address=get_client_ip(request),
                user_agent=request.META.get('HTTP_USER_AGENT', ''),
                details={'user_type': 'anonymous'}
            )
            
            return Response({
                'success': True,
                'user': UserSerializer(user).data,
                'message': 'Anonymous user created'
            })
            
        except Exception as e:
            logger.error(f'Anonymous user creation failed: {e}')
            return Response({
                'success': False,
                'message': 'Failed to create anonymous user'
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


class CSRFTokenView(APIView):
    """Get CSRF token for frontend"""
    permission_classes = [AllowAny]
    
    @method_decorator(ensure_csrf_cookie)
    def get(self, request):
        return Response({
            'csrfToken': get_token(request._request)
        })