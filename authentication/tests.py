from django.test import TestCase, Client
from django.contrib.auth import get_user_model
from django.urls import reverse
from rest_framework import status
import json
import uuid

User = get_user_model()

class AuthenticationTestCase(TestCase):
    """
    End-to-end authentication tests for Django backend
    """
    
    def setUp(self):
        """Set up test client and test data"""
        self.client = Client()
        self.unique_id = str(uuid.uuid4())[:8]
        
        # Test user data for registration
        self.registration_data = {
            'email': f'test_{self.unique_id}@example.com',
            'username': f'testuser_{self.unique_id}',
            'display_name': f'Test User {self.unique_id}',
            'password': f'UniqueTestPassword{self.unique_id}!@#',
            'password_confirm': f'UniqueTestPassword{self.unique_id}!@#',
            'profile_visibility': 'public'
        }
        
        # Test user data for login
        self.login_data = {
            'email': f'test_{self.unique_id}@example.com',
            'password': f'UniqueTestPassword{self.unique_id}!@#'
        }
    
    def test_user_registration_success(self):
        """Test successful user registration"""
        response = self.client.post(
            '/api/auth/register/',
            data=json.dumps(self.registration_data),
            content_type='application/json'
        )
        
        # Check response status and structure
        if response.status_code != status.HTTP_201_CREATED:
            print(f"Response status: {response.status_code}")
            print(f"Response data: {response.json()}")
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        
        response_data = response.json()
        self.assertTrue(response_data['success'])
        self.assertIn('user', response_data)
        self.assertIn('message', response_data)
        
        # Verify user was created in database
        user = User.objects.get(email=self.registration_data['email'])
        self.assertEqual(user.username, self.registration_data['username'])
        self.assertEqual(user.display_name, self.registration_data['display_name'])
        self.assertEqual(user.profile_visibility, self.registration_data['profile_visibility'])
        
        # Verify user is automatically logged in after registration
        self.assertTrue('sessionid' in response.cookies)
        
        print(f"✓ User registration successful for: {user.email}")
    
    def test_user_registration_duplicate_email(self):
        """Test registration with duplicate email"""
        # Create first user
        User.objects.create_user(
            username=f'existing_{self.unique_id}',
            email=self.registration_data['email'],
            password='password123'
        )
        
        # Try to register with same email
        response = self.client.post(
            '/api/auth/register/',
            data=json.dumps(self.registration_data),
            content_type='application/json'
        )
        
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        response_data = response.json()
        self.assertFalse(response_data['success'])
        self.assertIn('errors', response_data)
        
        print("✓ Duplicate email registration properly rejected")
    
    def test_user_registration_password_mismatch(self):
        """Test registration with password mismatch"""
        invalid_data = self.registration_data.copy()
        invalid_data['password_confirm'] = 'DifferentPassword123!'
        
        response = self.client.post(
            '/api/auth/register/',
            data=json.dumps(invalid_data),
            content_type='application/json'
        )
        
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        response_data = response.json()
        self.assertFalse(response_data['success'])
        
        print("✓ Password mismatch properly handled")
    
    def test_user_registration_weak_password(self):
        """Test registration with weak password"""
        invalid_data = self.registration_data.copy()
        invalid_data['password'] = 'weak'
        invalid_data['password_confirm'] = 'weak'
        
        response = self.client.post(
            '/api/auth/register/',
            data=json.dumps(invalid_data),
            content_type='application/json'
        )
        
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        response_data = response.json()
        self.assertFalse(response_data['success'])
        
        print("✓ Weak password properly rejected")
    
    def test_user_registration_missing_fields(self):
        """Test registration with missing required fields"""
        invalid_data = {
            'email': f'incomplete_{self.unique_id}@example.com'
            # Missing other required fields
        }
        
        response = self.client.post(
            '/api/auth/register/',
            data=json.dumps(invalid_data),
            content_type='application/json'
        )
        
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        response_data = response.json()
        self.assertFalse(response_data['success'])
        
        print("✓ Missing fields properly handled")

class LoginTestCase(TestCase):
    """
    Test user login functionality
    """
    
    def setUp(self):
        """Set up test client and create test user"""
        self.client = Client()
        self.unique_id = str(uuid.uuid4())[:8]
        
        # Create test user
        self.test_user = User.objects.create_user(
            username=f'logintest_{self.unique_id}',
            email=f'logintest_{self.unique_id}@example.com',
            password=f'UniqueLoginPassword{self.unique_id}!@#',
            display_name=f'Login Test User {self.unique_id}'
        )
        
        self.login_data = {
            'email': self.test_user.email,
            'password': f'UniqueLoginPassword{self.unique_id}!@#'
        }
    
    def test_user_login_success(self):
        """Test successful user login"""
        response = self.client.post(
            '/api/auth/login/',
            data=json.dumps(self.login_data),
            content_type='application/json'
        )
        
        # Check response status and structure
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        
        response_data = response.json()
        self.assertTrue(response_data['success'])
        self.assertIn('user', response_data)
        self.assertIn('message', response_data)
        
        # Verify user data in response
        user_data = response_data['user']
        self.assertEqual(user_data['email'], self.test_user.email)
        self.assertEqual(user_data['username'], self.test_user.username)
        
        # Verify session cookie is set
        self.assertTrue('sessionid' in response.cookies)
        
        print(f"✓ User login successful for: {self.test_user.email}")
    
    def test_user_login_invalid_credentials(self):
        """Test login with invalid credentials"""
        invalid_data = {
            'email': self.test_user.email,
            'password': 'WrongPassword123!'
        }
        
        response = self.client.post(
            '/api/auth/login/',
            data=json.dumps(invalid_data),
            content_type='application/json'
        )
        
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)
        response_data = response.json()
        self.assertFalse(response_data['success'])
        self.assertIn('message', response_data)
        
        print("✓ Invalid credentials properly rejected")
    
    def test_user_login_nonexistent_user(self):
        """Test login with non-existent user"""
        invalid_data = {
            'email': f'nonexistent_{self.unique_id}@example.com',
            'password': 'TestPassword123!'
        }
        
        response = self.client.post(
            '/api/auth/login/',
            data=json.dumps(invalid_data),
            content_type='application/json'
        )
        
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)
        response_data = response.json()
        self.assertFalse(response_data['success'])
        
        print("✓ Non-existent user login properly rejected")
    
    def test_user_login_missing_fields(self):
        """Test login with missing fields"""
        invalid_data = {
            'email': self.test_user.email
            # Missing password
        }
        
        response = self.client.post(
            '/api/auth/login/',
            data=json.dumps(invalid_data),
            content_type='application/json'
        )
        
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        response_data = response.json()
        self.assertFalse(response_data['success'])
        
        print("✓ Missing login fields properly handled")
    
    def test_user_login_account_lockout(self):
        """Test account lockout after failed attempts"""
        # Make 5 failed login attempts
        invalid_data = {
            'email': self.test_user.email,
            'password': 'WrongPassword123!'
        }
        
        for i in range(5):
            response = self.client.post(
                '/api/auth/login/',
                data=json.dumps(invalid_data),
                content_type='application/json'
            )
            self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)
        
        # 6th attempt should result in account lock
        response = self.client.post(
            '/api/auth/login/',
            data=json.dumps(invalid_data),
            content_type='application/json'
        )
        
        self.assertEqual(response.status_code, status.HTTP_423_LOCKED)
        response_data = response.json()
        self.assertFalse(response_data['success'])
        
        print("✓ Account lockout mechanism working correctly")


class AnonymousUserTestCase(TestCase):
    """
    Test anonymous user creation functionality
    """
    
    def setUp(self):
        """Set up test client"""
        self.client = Client()
    
    def test_anonymous_user_creation_success(self):
        """Test successful anonymous user creation"""
        response = self.client.post(
            '/api/auth/anonymous/',
            content_type='application/json'
        )
        
        # Check response status and structure
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        
        response_data = response.json()
        self.assertTrue(response_data['success'])
        self.assertIn('user', response_data)
        self.assertIn('message', response_data)
        
        # Verify user data in response
        user_data = response_data['user']
        self.assertTrue(user_data['isAnonymous'])
        self.assertTrue(user_data['username'].startswith('anon_'))
        self.assertEqual(user_data['displayName'], 'Anonymous User')
        
        # Verify session cookie is set
        self.assertTrue('sessionid' in response.cookies)
        
        # Verify user was created in database
        user = User.objects.get(username=user_data['username'])
        self.assertTrue(user.is_anonymous_user)
        self.assertTrue(user.email.endswith('@anonymous.local'))
        
        print(f"✓ Anonymous user created successfully: {user.username}")
    
    def test_multiple_anonymous_users(self):
        """Test that multiple anonymous users can be created"""
        # Create first anonymous user
        response1 = self.client.post(
            '/api/auth/anonymous/',
            content_type='application/json'
        )
        self.assertEqual(response1.status_code, status.HTTP_200_OK)
        user1_data = response1.json()['user']
        
        # Create second anonymous user with new client
        client2 = Client()
        response2 = client2.post(
            '/api/auth/anonymous/',
            content_type='application/json'
        )
        self.assertEqual(response2.status_code, status.HTTP_200_OK)
        user2_data = response2.json()['user']
        
        # Verify they are different users
        self.assertNotEqual(user1_data['username'], user2_data['username'])
        self.assertNotEqual(user1_data['uid'], user2_data['uid'])
        
        print("✓ Multiple anonymous users can be created successfully")
    
    def test_anonymous_user_auto_login(self):
        """Test that anonymous user is automatically logged in"""
        response = self.client.post(
            '/api/auth/anonymous/',
            content_type='application/json'
        )
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        
        # Verify session is active by checking current user
        user_response = self.client.get('/api/auth/users/me/')
        self.assertEqual(user_response.status_code, status.HTTP_200_OK)
        
        user_data = user_response.json()
        self.assertTrue(user_data['isAnonymous'])
        
        print("✓ Anonymous user automatically logged in")


class SessionManagementTestCase(TestCase):
    """
    Test session management functionality
    """
    
    def setUp(self):
        """Set up test client and create test user"""
        self.client = Client()
        self.unique_id = str(uuid.uuid4())[:8]
        
        # Create test user
        self.test_user = User.objects.create_user(
            username=f'sessiontest_{self.unique_id}',
            email=f'sessiontest_{self.unique_id}@example.com',
            password=f'UniqueSessionPassword{self.unique_id}!@#',
            display_name=f'Session Test User {self.unique_id}'
        )
        
        self.login_data = {
            'email': self.test_user.email,
            'password': f'UniqueSessionPassword{self.unique_id}!@#'
        }
    
    def test_session_creation_on_login(self):
        """Test that session is created when user logs in"""
        # Login user
        response = self.client.post(
            '/api/auth/login/',
            data=json.dumps(self.login_data),
            content_type='application/json'
        )
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        
        # Verify session cookie exists
        self.assertTrue('sessionid' in response.cookies)
        
        # Verify user can access authenticated endpoints
        user_response = self.client.get('/api/auth/users/me/')
        self.assertEqual(user_response.status_code, status.HTTP_200_OK)
        
        user_data = user_response.json()
        self.assertEqual(user_data['email'], self.test_user.email)
        
        print("✓ Session created successfully on login")
    
    def test_session_persistence(self):
        """Test that session persists across requests"""
        # Login user
        login_response = self.client.post(
            '/api/auth/login/',
            data=json.dumps(self.login_data),
            content_type='application/json'
        )
        self.assertEqual(login_response.status_code, status.HTTP_200_OK)
        
        # Make multiple authenticated requests
        for i in range(3):
            response = self.client.get('/api/auth/users/me/')
            self.assertEqual(response.status_code, status.HTTP_200_OK)
            
            user_data = response.json()
            self.assertEqual(user_data['email'], self.test_user.email)
        
        print("✓ Session persists across multiple requests")
    
    def test_logout_destroys_session(self):
        """Test that logout properly destroys session"""
        # Login user
        login_response = self.client.post(
            '/api/auth/login/',
            data=json.dumps(self.login_data),
            content_type='application/json'
        )
        self.assertEqual(login_response.status_code, status.HTTP_200_OK)
        
        # Verify user is authenticated
        user_response = self.client.get('/api/auth/users/me/')
        self.assertEqual(user_response.status_code, status.HTTP_200_OK)
        
        # Logout user
        logout_response = self.client.post('/api/auth/logout/')
        self.assertEqual(logout_response.status_code, status.HTTP_200_OK)
        
        logout_data = logout_response.json()
        self.assertTrue(logout_data['success'])
        
        # Verify user can no longer access authenticated endpoints
        user_response = self.client.get('/api/auth/users/me/')
        self.assertEqual(user_response.status_code, status.HTTP_403_FORBIDDEN)
        
        print("✓ Logout properly destroys session")
    
    def test_session_security_tracking(self):
        """Test that session security information is tracked"""
        from authentication.models import UserSession, SecurityEvent
        
        # Login user
        response = self.client.post(
            '/api/auth/login/',
            data=json.dumps(self.login_data),
            content_type='application/json',
            HTTP_USER_AGENT='Test Browser',
            REMOTE_ADDR='127.0.0.1'
        )
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        
        # Verify UserSession was created
        session = UserSession.objects.filter(user=self.test_user).first()
        self.assertIsNotNone(session)
        self.assertEqual(session.ip_address, '127.0.0.1')
        self.assertEqual(session.user_agent, 'Test Browser')
        self.assertTrue(session.is_active)
        
        # Verify SecurityEvent was logged
        security_event = SecurityEvent.objects.filter(
            user=self.test_user,
            event_type='LOGIN_SUCCESS'
        ).first()
        self.assertIsNotNone(security_event)
        self.assertEqual(security_event.ip_address, '127.0.0.1')
        
        print("✓ Session security tracking working correctly")
    
    def test_concurrent_sessions(self):
        """Test handling of concurrent sessions from different clients"""
        # Login with first client
        client1 = Client()
        response1 = client1.post(
            '/api/auth/login/',
            data=json.dumps(self.login_data),
            content_type='application/json'
        )
        self.assertEqual(response1.status_code, status.HTTP_200_OK)
        
        # Login with second client (same user)
        client2 = Client()
        response2 = client2.post(
            '/api/auth/login/',
            data=json.dumps(self.login_data),
            content_type='application/json'
        )
        self.assertEqual(response2.status_code, status.HTTP_200_OK)
        
        # Both sessions should be valid
        user_response1 = client1.get('/api/auth/users/me/')
        self.assertEqual(user_response1.status_code, status.HTTP_200_OK)
        
        user_response2 = client2.get('/api/auth/users/me/')
        self.assertEqual(user_response2.status_code, status.HTTP_200_OK)
        
        print("✓ Concurrent sessions handled correctly")


class EndToEndAuthFlowTestCase(TestCase):
    """
    Complete end-to-end authentication flow tests
    """
    
    def setUp(self):
        """Set up test client"""
        self.client = Client()
        self.unique_id = str(uuid.uuid4())[:8]
    
    def test_complete_registration_login_logout_flow(self):
        """Test complete user journey: registration -> login -> logout"""
        # Step 1: Register new user
        registration_data = {
            'email': f'e2e_{self.unique_id}@example.com',
            'username': f'e2euser_{self.unique_id}',
            'display_name': f'E2E Test User {self.unique_id}',
            'password': f'UniqueE2EPassword{self.unique_id}!@#',
            'password_confirm': f'UniqueE2EPassword{self.unique_id}!@#',
            'profile_visibility': 'public'
        }
        
        register_response = self.client.post(
            '/api/auth/register/',
            data=json.dumps(registration_data),
            content_type='application/json'
        )
        
        self.assertEqual(register_response.status_code, status.HTTP_201_CREATED)
        register_data = register_response.json()
        self.assertTrue(register_data['success'])
        
        # Step 2: Verify auto-login after registration
        user_response = self.client.get('/api/auth/users/me/')
        self.assertEqual(user_response.status_code, status.HTTP_200_OK)
        
        # Step 3: Logout
        logout_response = self.client.post('/api/auth/logout/')
        self.assertEqual(logout_response.status_code, status.HTTP_200_OK)
        
        # Step 4: Verify logout worked
        user_response = self.client.get('/api/auth/users/me/')
        self.assertEqual(user_response.status_code, status.HTTP_403_FORBIDDEN)
        
        # Step 5: Login again
        login_data = {
            'email': registration_data['email'],
            'password': registration_data['password']
        }
        
        login_response = self.client.post(
            '/api/auth/login/',
            data=json.dumps(login_data),
            content_type='application/json'
        )
        
        self.assertEqual(login_response.status_code, status.HTTP_200_OK)
        login_response_data = login_response.json()
        self.assertTrue(login_response_data['success'])
        
        # Step 6: Verify login worked
        user_response = self.client.get('/api/auth/users/me/')
        self.assertEqual(user_response.status_code, status.HTTP_200_OK)
        
        user_data = user_response.json()
        self.assertEqual(user_data['email'], registration_data['email'])
        
        print("✓ Complete registration -> login -> logout -> login flow successful")
    
    def test_anonymous_to_registered_user_flow(self):
        """Test anonymous user converting to registered user"""
        # Step 1: Create anonymous user
        anon_response = self.client.post(
            '/api/auth/anonymous/',
            content_type='application/json'
        )
        
        self.assertEqual(anon_response.status_code, status.HTTP_200_OK)
        anon_data = anon_response.json()
        self.assertTrue(anon_data['success'])
        self.assertTrue(anon_data['user']['isAnonymous'])
        
        # Step 2: Logout anonymous user
        logout_response = self.client.post('/api/auth/logout/')
        self.assertEqual(logout_response.status_code, status.HTTP_200_OK)
        
        # Step 3: Register as regular user
        registration_data = {
            'email': f'convert_{self.unique_id}@example.com',
            'username': f'convertuser_{self.unique_id}',
            'display_name': f'Convert Test User {self.unique_id}',
            'password': f'UniqueConvertPassword{self.unique_id}!@#',
            'password_confirm': f'UniqueConvertPassword{self.unique_id}!@#',
            'profile_visibility': 'public'
        }
        
        register_response = self.client.post(
            '/api/auth/register/',
            data=json.dumps(registration_data),
            content_type='application/json'
        )
        
        self.assertEqual(register_response.status_code, status.HTTP_201_CREATED)
        register_data = register_response.json()
        self.assertTrue(register_data['success'])
        self.assertFalse(register_data['user']['isAnonymous'])
        
        print("✓ Anonymous to registered user conversion successful")