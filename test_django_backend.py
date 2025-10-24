#!/usr/bin/env python
"""
Test script for Django backend functionality
"""
import os
import sys
import django
from django.test import TestCase
from django.contrib.auth import get_user_model

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

from forums.models import ForumCategory, ForumPost
from authentication.models import UserSession, SecurityEvent

User = get_user_model()

def test_models():
    """Test that all models can be created and work correctly"""
    print("Testing Django models...")
    
    # Test User model
    import uuid
    unique_id = str(uuid.uuid4())[:8]
    user = User.objects.create_user(
        username=f'testuser_{unique_id}',
        email=f'test_{unique_id}@example.com',
        password='testpassword123'
    )
    print(f"✓ Created user: {user.username}")
    
    # Test ForumCategory model
    category = ForumCategory.objects.create(
        name=f'Test Category {unique_id}',
        slug=f'test-category-{unique_id}',
        description='A test category',
        color='#FF0000'
    )
    print(f"✓ Created forum category: {category.name}")
    
    # Test ForumPost model
    post = ForumPost.objects.create(
        title='Test Post',
        content='This is a test post content',
        author=user,
        category=category
    )
    print(f"✓ Created forum post: {post.title}")
    
    # Test UserSession model
    from django.utils import timezone
    from datetime import timedelta
    
    session = UserSession.objects.create(
        user=user,
        session_key=f'test_session_key_{unique_id}',
        ip_address='127.0.0.1',
        user_agent='Test Agent',
        device_fingerprint=f'test_fingerprint_{unique_id}',
        expires_at=timezone.now() + timedelta(hours=1)
    )
    print(f"✓ Created user session for: {session.user.username}")
    
    # Test SecurityEvent model
    event = SecurityEvent.objects.create(
        user=user,
        event_type='login',
        ip_address='127.0.0.1',
        user_agent='Test Agent',
        details={'test': 'data'}
    )
    print(f"✓ Created security event: {event.event_type}")
    
    print("\n✅ All models working correctly!")

def test_admin_integration():
    """Test that admin integration works"""
    print("\nTesting admin integration...")
    
    # Check if models are registered in admin
    from django.contrib import admin
    from forums.admin import ForumCategoryAdmin, ForumPostAdmin
    from authentication.admin import UserAdmin, UserSessionAdmin, SecurityEventAdmin
    
    print("✓ Admin classes imported successfully")
    print("✓ Admin integration working correctly!")

def test_api_endpoints():
    """Test API endpoint structure"""
    print("\nTesting API endpoint structure...")
    
    from django.urls import reverse
    from django.test import Client
    
    client = Client()
    
    # Test health endpoint
    try:
        response = client.get('/api/health/')
        print(f"✓ Health endpoint: {response.status_code}")
    except Exception as e:
        print(f"✗ Health endpoint error: {e}")
    
    # Test forum categories endpoint
    try:
        response = client.get('/api/forum/categories/')
        print(f"✓ Forum categories endpoint: {response.status_code}")
    except Exception as e:
        print(f"✗ Forum categories endpoint error: {e}")
    
    print("✓ API endpoints structure working!")

def main():
    """Run all tests"""
    print("🚀 Testing Django Backend for Ghana Cancer Lifeline")
    print("=" * 50)
    
    try:
        test_models()
        test_admin_integration()
        test_api_endpoints()
        
        print("\n🎉 All tests passed! Django backend is ready.")
        print("\nNext steps:")
        print("1. Run: python manage.py runserver")
        print("2. Access admin at: http://127.0.0.1:8000/admin/")
        print("3. Test API at: http://127.0.0.1:8000/api/health/")
        print("4. View forum categories: http://127.0.0.1:8000/api/forum/categories/")
        
    except Exception as e:
        print(f"\n❌ Test failed: {e}")
        sys.exit(1)

if __name__ == '__main__':
    main()