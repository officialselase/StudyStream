from django.core.management.base import BaseCommand
from django.utils import timezone
from datetime import timedelta
from content.models import EventCategory, Event
import random

class Command(BaseCommand):
    help = 'Populate the database with sample events'

    def handle(self, *args, **options):
        self.stdout.write('Creating event categories...')
        
        # Create event categories
        categories_data = [
            {
                'name': 'Support Groups',
                'description': 'Peer support and group therapy sessions',
                'slug': 'support-groups',
                'color': 'purple',
                'icon': 'users',
                'sort_order': 1
            },
            {
                'name': 'Educational Workshops',
                'description': 'Learning sessions about cancer care and treatment',
                'slug': 'educational-workshops',
                'color': 'blue',
                'icon': 'book',
                'sort_order': 2
            },
            {
                'name': 'Wellness & Fitness',
                'description': 'Physical and mental wellness activities',
                'slug': 'wellness-fitness',
                'color': 'green',
                'icon': 'heart',
                'sort_order': 3
            },
            {
                'name': 'Fundraising Events',
                'description': 'Community fundraising and awareness events',
                'slug': 'fundraising-events',
                'color': 'pink',
                'icon': 'gift',
                'sort_order': 4
            }
        ]

        categories = {}
        for cat_data in categories_data:
            category, created = EventCategory.objects.get_or_create(
                slug=cat_data['slug'],
                defaults=cat_data
            )
            categories[cat_data['slug']] = category
            if created:
                self.stdout.write(f'Created category: {category.name}')

        self.stdout.write('Creating sample events...')

        # Sample events data
        events_data = [
            {
                'title': 'Breast Cancer Support Group - Weekly Meeting',
                'slug': 'breast-cancer-support-group-weekly',
                'description': 'A safe space for breast cancer patients and survivors to share experiences and support each other.',
                'detailed_description': 'Join our weekly breast cancer support group where patients, survivors, and caregivers come together to share experiences, offer mutual support, and learn from each other.',
                'event_type': 'support_group',
                'category': categories['support-groups'],
                'start_datetime': timezone.now() + timedelta(days=3, hours=18),
                'end_datetime': timezone.now() + timedelta(days=3, hours=19, minutes=30),
                'is_virtual': False,
                'location_name': 'Ghana Cancer Society',
                'location_address': '123 Independence Avenue, Accra',
                'location_city': 'Accra',
                'location_region': 'Greater Accra',
                'access_level': 'public',
                'registration_required': True,
                'max_attendees': 20,
                'is_free': True,
                'organizer_name': 'Dr. Akosua Mensah',
                'organizer_organization': 'Ghana Cancer Society',
                'organizer_email': 'support@ghanacancer.org',
                'organizer_phone': '+233 20 123 4567',
                'target_audience': ['patients', 'survivors', 'caregivers'],
                'tags': ['breast cancer', 'support group', 'weekly', 'accra'],
                'status': 'published',
                'is_featured': True,
                'send_reminders': True,
                'reminder_hours': [24, 2]
            },
            {
                'title': 'Understanding Chemotherapy: What to Expect',
                'slug': 'understanding-chemotherapy-workshop',
                'description': 'Educational workshop for patients and families about chemotherapy treatment, side effects, and management strategies.',
                'detailed_description': 'This comprehensive workshop is designed for cancer patients who are about to start chemotherapy or are currently undergoing treatment.',
                'event_type': 'workshop',
                'category': categories['educational-workshops'],
                'start_datetime': timezone.now() + timedelta(days=7, hours=14),
                'end_datetime': timezone.now() + timedelta(days=7, hours=16),
                'is_virtual': True,
                'virtual_meeting_url': 'https://zoom.us/j/123456789',
                'virtual_meeting_id': '123 456 789',
                'virtual_meeting_password': 'chemo2024',
                'access_level': 'public',
                'registration_required': True,
                'max_attendees': 50,
                'is_free': True,
                'organizer_name': 'Nurse Patricia Asante',
                'organizer_organization': 'Korle-Bu Teaching Hospital',
                'organizer_email': 'education@korlebu.gov.gh',
                'target_audience': ['patients', 'families', 'caregivers'],
                'tags': ['chemotherapy', 'education', 'treatment', 'virtual'],
                'status': 'published',
                'is_featured': True,
                'send_reminders': True,
                'reminder_hours': [48, 24, 2]
            },
            {
                'title': 'Yoga for Cancer Patients and Survivors',
                'slug': 'yoga-for-cancer-patients',
                'description': 'Gentle yoga session designed specifically for cancer patients and survivors to improve flexibility, reduce stress, and promote healing.',
                'detailed_description': 'Join us for a gentle yoga session specifically designed for cancer patients and survivors.',
                'event_type': 'workshop',
                'category': categories['wellness-fitness'],
                'start_datetime': timezone.now() + timedelta(days=5, hours=10),
                'end_datetime': timezone.now() + timedelta(days=5, hours=11, minutes=30),
                'is_virtual': False,
                'location_name': 'Peace and Love Hospital Wellness Center',
                'location_address': '456 Ring Road, Kumasi',
                'location_city': 'Kumasi',
                'location_region': 'Ashanti',
                'access_level': 'public',
                'registration_required': True,
                'max_attendees': 15,
                'is_free': True,
                'organizer_name': 'Sarah Boateng',
                'organizer_organization': 'Wellness for All Ghana',
                'organizer_email': 'yoga@wellnessforall.gh',
                'target_audience': ['patients', 'survivors'],
                'tags': ['yoga', 'wellness', 'exercise', 'stress relief', 'kumasi'],
                'status': 'published',
                'send_reminders': True,
                'reminder_hours': [24, 2]
            },
            {
                'title': 'Walk for Hope - Annual Fundraising Event',
                'slug': 'walk-for-hope-annual-fundraiser',
                'description': 'Join our annual 5K walk to raise funds for cancer research and patient support programs. All fitness levels welcome!',
                'detailed_description': 'Join hundreds of cancer survivors, families, and supporters for our annual Walk for Hope fundraising event.',
                'event_type': 'fundraiser',
                'category': categories['fundraising-events'],
                'start_datetime': timezone.now() + timedelta(days=14, hours=7),
                'end_datetime': timezone.now() + timedelta(days=14, hours=11),
                'is_virtual': False,
                'location_name': 'University of Ghana, Legon Campus',
                'location_address': 'University of Ghana, Legon',
                'location_city': 'Accra',
                'location_region': 'Greater Accra',
                'access_level': 'public',
                'registration_required': True,
                'registration_deadline': timezone.now() + timedelta(days=10),
                'max_attendees': 500,
                'is_free': False,
                'cost': 50.00,
                'early_bird_cost': 40.00,
                'early_bird_deadline': timezone.now() + timedelta(days=7),
                'organizer_name': 'Ghana Cancer Foundation',
                'organizer_email': 'events@ghanacancerfoundation.org',
                'organizer_phone': '+233 30 276 8901',
                'target_audience': ['general', 'families', 'survivors'],
                'tags': ['fundraising', '5k walk', 'community', 'research', 'legon'],
                'status': 'published',
                'is_featured': True,
                'send_reminders': True,
                'reminder_hours': [168, 48, 24]
            }
        ]

        # Create events
        for event_data in events_data:
            event, created = Event.objects.get_or_create(
                slug=event_data['slug'],
                defaults=event_data
            )
            if created:
                self.stdout.write(f'Created event: {event.title}')
                # Simulate some registrations for realistic data
                if event.registration_required:
                    event.registration_count = random.randint(5, min(event.max_attendees or 50, 30))
                    event.save()

        self.stdout.write(
            self.style.SUCCESS(
                f'Successfully populated {Event.objects.count()} events '
                f'across {EventCategory.objects.count()} categories'
            )
        )