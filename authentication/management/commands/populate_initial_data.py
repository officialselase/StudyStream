from django.core.management.base import BaseCommand
from forums.models import ForumCategory


class Command(BaseCommand):
    help = 'Populate initial forum categories for Ghana Cancer Lifeline'

    def handle(self, *args, **options):
        categories = [
            {
                'name': 'General Cancer Support',
                'slug': 'general-cancer-support',
                'description': 'General discussions about cancer support, treatment, and experiences',
                'color': '#3B82F6',
                'icon': 'heart'
            },
            {
                'name': 'Breast Cancer Forum',
                'slug': 'breast-cancer-forum',
                'description': 'Dedicated space for breast cancer patients and survivors',
                'color': '#EC4899',
                'icon': 'ribbon'
            },
            {
                'name': 'Caregivers Corner',
                'slug': 'caregivers-corner',
                'description': 'Support and resources for family members and caregivers',
                'color': '#10B981',
                'icon': 'users'
            },
            {
                'name': 'Survivor Stories',
                'slug': 'survivor-stories',
                'description': 'Share your journey and inspire others with your story',
                'color': '#F59E0B',
                'icon': 'star'
            },
            {
                'name': 'Mental Health Support',
                'slug': 'mental-health-support',
                'description': 'Emotional support and mental health resources',
                'color': '#8B5CF6',
                'icon': 'brain'
            },
            {
                'name': 'Ghana-Specific Support',
                'slug': 'ghana-specific-support',
                'description': 'Local healthcare navigation and Ghana-specific resources',
                'color': '#EF4444',
                'icon': 'map'
            }
        ]

        for category_data in categories:
            category, created = ForumCategory.objects.get_or_create(
                name=category_data['name'],
                defaults=category_data
            )
            
            if created:
                self.stdout.write(
                    self.style.SUCCESS(f'Created category: {category.name}')
                )
            else:
                self.stdout.write(
                    self.style.WARNING(f'Category already exists: {category.name}')
                )

        self.stdout.write(
            self.style.SUCCESS('Successfully populated initial forum categories!')
        )