from django.test import TestCase, Client
from django.urls import reverse
from django.utils import timezone
from django.contrib.auth import get_user_model
from datetime import timedelta
import json

from .models import (
    VirtualProgram, ProgramRegistration, ProgramSeries, 
    ResourceCategory, SeriesFollower
)

User = get_user_model()

class VirtualProgramModelTest(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            username='testuser',
            email='test@example.com',
            password='testpass123'
        )
        
        self.category = ResourceCategory.objects.create(
            name='Test Category',
            slug='test-category',
            description='Test category for virtual programs'
        )
        
        self.series = ProgramSeries.objects.create(
            title='Test Series',
            slug='test-series',
            description='Test program series',
            category=self.category,
            host_name='Test Host',
            start_date=timezone.now().date()
        )

    def test_virtual_program_creation(self):
        """Test creating a virtual program"""
        program = VirtualProgram.objects.create(
            title='Test Program',
            slug='test-program',
            description='Test program description',
            program_type='webinar',
            category=self.category,
            series=self.series,
            start_datetime=timezone.now() + timedelta(days=1),
            end_datetime=timezone.now() + timedelta(days=1, hours=1),
            duration_minutes=60,
            host_name='Test Host',
            status='published'
        )
        
        self.assertEqual(program.title, 'Test Program')
        self.assertEqual(program.program_type, 'webinar')
        self.assertTrue(program.is_upcoming)
        self.assertFalse(program.is_past)
        self.assertTrue(program.can_register)

    def test_program_registration(self):
        """Test program registration functionality"""
        program = VirtualProgram.objects.create(
            title='Test Program',
            slug='test-program',
            description='Test program description',
            program_type='webinar',
            category=self.category,
            start_datetime=timezone.now() + timedelta(days=1),
            end_datetime=timezone.now() + timedelta(days=1, hours=1),
            duration_minutes=60,
            host_name='Test Host',
            status='published',
            registration_required=True,
            max_participants=10
        )
        
        # Test registration
        registration = ProgramRegistration.objects.create(
            program=program,
            user=self.user,
            registration_notes='Test registration'
        )
        
        self.assertEqual(registration.status, 'registered')
        self.assertEqual(registration.program, program)
        self.assertEqual(registration.user, self.user)

    def test_series_follower(self):
        """Test series following functionality"""
        follower = SeriesFollower.objects.create(
            user=self.user,
            series=self.series,
            notify_new_programs=True
        )
        
        self.assertEqual(follower.user, self.user)
        self.assertEqual(follower.series, self.series)
        self.assertTrue(follower.notify_new_programs)

class VirtualProgramAPITest(TestCase):
    def setUp(self):
        self.client = Client()
        self.user = User.objects.create_user(
            username='testuser',
            email='test@example.com',
            password='testpass123'
        )
        
        self.category = ResourceCategory.objects.create(
            name='Test Category',
            slug='test-category',
            description='Test category for virtual programs'
        )
        
        self.program = VirtualProgram.objects.create(
            title='Test Program',
            slug='test-program',
            description='Test program description',
            program_type='webinar',
            category=self.category,
            start_datetime=timezone.now() + timedelta(days=1),
            end_datetime=timezone.now() + timedelta(days=1, hours=1),
            duration_minutes=60,
            host_name='Test Host',
            status='published',
            registration_required=True
        )

    def test_virtual_programs_list_api(self):
        """Test virtual programs list API endpoint"""
        url = reverse('virtual-program-list')
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, 200)
        data = json.loads(response.content)
        self.assertIsInstance(data, list)
        self.assertEqual(len(data), 1)
        self.assertEqual(data[0]['title'], 'Test Program')

    def test_virtual_program_detail_api(self):
        """Test virtual program detail API endpoint"""
        url = reverse('virtual-program-detail', kwargs={'slug': self.program.slug})
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, 200)
        data = json.loads(response.content)
        self.assertEqual(data['title'], 'Test Program')
        self.assertEqual(data['program_type'], 'webinar')

    def test_program_registration_api(self):
        """Test program registration API endpoint"""
        self.client.login(username='testuser', password='testpass123')
        
        url = reverse('toggle-program-registration', kwargs={'program_id': self.program.id})
        response = self.client.post(url, {
            'registration_notes': 'Test registration via API'
        }, content_type='application/json')
        
        self.assertEqual(response.status_code, 201)
        
        # Check that registration was created
        registration = ProgramRegistration.objects.get(
            user=self.user, 
            program=self.program
        )
        self.assertEqual(registration.status, 'registered')

    def test_virtual_programs_stats_api(self):
        """Test virtual programs stats API endpoint"""
        url = reverse('virtual-programs-stats')
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, 200)
        data = json.loads(response.content)
        
        self.assertIn('total_programs', data)
        self.assertIn('upcoming_programs', data)
        self.assertIn('popular_programs', data)
        self.assertEqual(data['total_programs'], 1)

    def test_featured_virtual_programs_api(self):
        """Test featured virtual programs API endpoint"""
        # Make the program featured
        self.program.is_featured = True
        self.program.save()
        
        url = reverse('featured-virtual-programs')
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, 200)
        data = json.loads(response.content)
        self.assertIsInstance(data, list)
        self.assertEqual(len(data), 1)
        self.assertTrue(data[0]['is_featured'])

class VirtualProgramFilterTest(TestCase):
    def setUp(self):
        self.client = Client()
        
        self.category1 = ResourceCategory.objects.create(
            name='Education',
            slug='education',
            description='Educational programs'
        )
        
        self.category2 = ResourceCategory.objects.create(
            name='Support',
            slug='support',
            description='Support programs'
        )
        
        # Create programs with different types and categories
        VirtualProgram.objects.create(
            title='Webinar Program',
            slug='webinar-program',
            description='Test webinar',
            program_type='webinar',
            category=self.category1,
            start_datetime=timezone.now() + timedelta(days=1),
            end_datetime=timezone.now() + timedelta(days=1, hours=1),
            duration_minutes=60,
            host_name='Host 1',
            status='published'
        )
        
        VirtualProgram.objects.create(
            title='Support Group',
            slug='support-group',
            description='Test support group',
            program_type='support_group',
            category=self.category2,
            start_datetime=timezone.now() + timedelta(days=2),
            end_datetime=timezone.now() + timedelta(days=2, hours=1),
            duration_minutes=90,
            host_name='Host 2',
            status='published'
        )

    def test_filter_by_program_type(self):
        """Test filtering programs by type"""
        url = reverse('virtual-program-list')
        response = self.client.get(url, {'type': 'webinar'})
        
        self.assertEqual(response.status_code, 200)
        data = json.loads(response.content)
        self.assertEqual(len(data), 1)
        self.assertEqual(data[0]['program_type'], 'webinar')

    def test_filter_by_category(self):
        """Test filtering programs by category"""
        url = reverse('virtual-program-list')
        response = self.client.get(url, {'category': 'support'})
        
        self.assertEqual(response.status_code, 200)
        data = json.loads(response.content)
        self.assertEqual(len(data), 1)
        self.assertEqual(data[0]['category_name'], 'Support')

    def test_search_programs(self):
        """Test searching programs"""
        url = reverse('virtual-program-list')
        response = self.client.get(url, {'search': 'webinar'})
        
        self.assertEqual(response.status_code, 200)
        data = json.loads(response.content)
        self.assertEqual(len(data), 1)
        self.assertIn('webinar', data[0]['title'].lower())

    def test_filter_upcoming_programs(self):
        """Test filtering upcoming programs"""
        url = reverse('virtual-program-list')
        response = self.client.get(url, {'time': 'upcoming'})
        
        self.assertEqual(response.status_code, 200)
        data = json.loads(response.content)
        self.assertEqual(len(data), 2)  # Both programs are upcoming