import time
import json
import logging
from django.http import JsonResponse
from django.utils.deprecation import MiddlewareMixin
from django.core.cache import cache
from django.conf import settings
from django.utils import timezone
from authentication.models import SecurityEvent
from django.contrib.auth import get_user_model

User = get_user_model()
logger = logging.getLogger('security')

class SecurityMiddleware(MiddlewareMixin):
    """
    Enhanced security middleware maintaining all existing security features
    """
    
    def process_request(self, request):
        # Add security headers
        request.start_time = time.time()
        
        # Log security-relevant requests
        if self.is_security_relevant(request):
            self.log_security_event(request, 'REQUEST_RECEIVED')
        
        return None
    
    def process_response(self, request, response):
        # Add security headers
        response['X-Content-Type-Options'] = 'nosniff'
        response['X-Frame-Options'] = 'DENY'
        response['X-XSS-Protection'] = '1; mode=block'
        response['Referrer-Policy'] = 'strict-origin-when-cross-origin'
        
        if not settings.DEBUG:
            response['Strict-Transport-Security'] = 'max-age=31536000; includeSubDomains; preload'
        
        # Log response time for monitoring
        if hasattr(request, 'start_time'):
            response_time = time.time() - request.start_time
            if response_time > 2.0:  # Log slow requests
                logger.warning(f'Slow request: {request.path} took {response_time:.2f}s')
        
        return response
    
    def is_security_relevant(self, request):
        """Check if request is security-relevant"""
        security_paths = ['/api/auth/', '/admin/', '/api/users/']
        return any(request.path.startswith(path) for path in security_paths)
    
    def log_security_event(self, request, event_type):
        """Log security events"""
        try:
            user = getattr(request, 'user', None)
            if user and user.is_authenticated:
                user_id = user.id
            else:
                user_id = None
            
            SecurityEvent.objects.create(
                user_id=user_id,
                event_type=event_type,
                ip_address=self.get_client_ip(request),
                user_agent=request.META.get('HTTP_USER_AGENT', ''),
                details={
                    'path': request.path,
                    'method': request.method,
                }
            )
        except Exception as e:
            logger.error(f'Failed to log security event: {e}')
    
    def get_client_ip(self, request):
        """Get client IP address"""
        x_forwarded_for = request.META.get('HTTP_X_FORWARDED_FOR')
        if x_forwarded_for:
            ip = x_forwarded_for.split(',')[0]
        else:
            ip = request.META.get('REMOTE_ADDR')
        return ip


class RateLimitMiddleware(MiddlewareMixin):
    """
    Rate limiting middleware to prevent abuse
    """
    
    def process_request(self, request):
        if not getattr(settings, 'RATE_LIMIT_ENABLE', True):
            return None
        
        ip_address = self.get_client_ip(request)
        user = getattr(request, 'user', None)
        
        # Check IP-based rate limit
        ip_key = f'rate_limit_ip_{ip_address}'
        ip_requests = cache.get(ip_key, 0)
        
        if ip_requests >= settings.RATE_LIMIT_PER_IP:
            logger.warning(f'Rate limit exceeded for IP: {ip_address}')
            return JsonResponse({
                'error': 'Rate limit exceeded',
                'message': 'Too many requests from this IP address'
            }, status=429)
        
        # Check user-based rate limit
        if user and user.is_authenticated:
            user_key = f'rate_limit_user_{user.id}'
            user_requests = cache.get(user_key, 0)
            
            if user_requests >= settings.RATE_LIMIT_PER_USER:
                logger.warning(f'Rate limit exceeded for user: {user.id}')
                return JsonResponse({
                    'error': 'Rate limit exceeded',
                    'message': 'Too many requests from this user'
                }, status=429)
            
            # Increment user counter
            cache.set(user_key, user_requests + 1, 60)  # 1 minute window
        
        # Increment IP counter
        cache.set(ip_key, ip_requests + 1, 60)  # 1 minute window
        
        return None
    
    def get_client_ip(self, request):
        """Get client IP address"""
        x_forwarded_for = request.META.get('HTTP_X_FORWARDED_FOR')
        if x_forwarded_for:
            ip = x_forwarded_for.split(',')[0]
        else:
            ip = request.META.get('REMOTE_ADDR')
        return ip


class AuditMiddleware(MiddlewareMixin):
    """
    Audit logging middleware for compliance
    """
    
    def process_request(self, request):
        # Log data access for GDPR compliance
        if self.is_data_access(request):
            self.log_data_access(request)
        
        return None
    
    def is_data_access(self, request):
        """Check if request involves personal data access"""
        data_paths = ['/api/users/', '/api/profile/', '/api/forum-posts/']
        return any(request.path.startswith(path) for path in data_paths)
    
    def log_data_access(self, request):
        """Log data access for audit trail"""
        try:
            user = getattr(request, 'user', None)
            if user and user.is_authenticated:
                SecurityEvent.objects.create(
                    user=user,
                    event_type='DATA_ACCESS',
                    ip_address=self.get_client_ip(request),
                    user_agent=request.META.get('HTTP_USER_AGENT', ''),
                    details={
                        'path': request.path,
                        'method': request.method,
                        'timestamp': timezone.now().isoformat(),
                    }
                )
        except Exception as e:
            logger.error(f'Failed to log data access: {e}')
    
    def get_client_ip(self, request):
        """Get client IP address"""
        x_forwarded_for = request.META.get('HTTP_X_FORWARDED_FOR')
        if x_forwarded_for:
            ip = x_forwarded_for.split(',')[0]
        else:
            ip = request.META.get('REMOTE_ADDR')
        return ip