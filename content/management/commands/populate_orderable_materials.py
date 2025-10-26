from django.core.management.base import BaseCommand
from django.utils.text import slugify
from content.models import ResourceCategory, OrderableMaterial
import json

class Command(BaseCommand):
    help = 'Populate orderable educational materials for Ghana Cancer Lifeline'

    def handle(self, *args, **options):
        self.stdout.write('Populating orderable educational materials...')
        
        # Get or create categories
        categories = {}
        category_data = [
            ('General Cancer Support', 'general-cancer-support'),
            ('Breast Cancer', 'breast-cancer'),
            ('Cervical Cancer', 'cervical-cancer'),
            ('Prostate Cancer', 'prostate-cancer'),
            ('Childhood Cancer', 'childhood-cancer'),
            ('Caregivers Resources', 'caregivers-resources'),
            ('Prevention & Screening', 'prevention-screening'),
            ('Treatment Information', 'treatment-information'),
            ('Nutrition & Wellness', 'nutrition-wellness'),
            ('Mental Health Support', 'mental-health-support'),
        ]
        
        for name, slug in category_data:
            category, created = ResourceCategory.objects.get_or_create(
                slug=slug,
                defaults={'name': name, 'description': f'Resources for {name.lower()}'}
            )
            categories[slug] = category
            if created:
                self.stdout.write(f'Created category: {name}')

        # Sample orderable materials
        materials_data = [
            {
                'title': 'Understanding Cancer: A Patient\'s Guide',
                'description': 'Comprehensive guide explaining cancer basics, treatment options, and what to expect during treatment.',
                'detailed_description': 'This 48-page booklet provides essential information for newly diagnosed cancer patients and their families. It covers cancer basics, treatment types, side effects management, and emotional support resources. Written in simple language with illustrations.',
                'material_format': 'booklet',
                'category': 'general-cancer-support',
                'target_audience': ['patients', 'families', 'caregivers'],
                'dimensions': '8.5 x 11 inches',
                'pages': 48,
                'language': 'en',
                'availability_status': 'available',
                'stock_quantity': 500,
                'max_order_quantity': 25,
                'min_order_quantity': 1,
                'is_free': True,
                'unit_cost': 0.00,
                'shipping_cost': 5.00,
                'author': 'Ghana Cancer Society',
                'tags': ['cancer basics', 'patient guide', 'treatment information'],
                'is_featured': True,
                'is_new': True,
            },
            {
                'title': 'Breast Cancer Awareness Poster',
                'description': 'Educational poster promoting breast cancer awareness and early detection.',
                'detailed_description': 'Large format poster (A2 size) featuring breast self-examination techniques, warning signs, and local screening resources in Ghana. Suitable for clinics, community centers, and educational programs.',
                'material_format': 'poster',
                'category': 'breast-cancer',
                'target_audience': ['general', 'healthcare_providers'],
                'dimensions': 'A2 (16.5 x 23.4 inches)',
                'language': 'en',
                'availability_status': 'available',
                'stock_quantity': 200,
                'max_order_quantity': 10,
                'min_order_quantity': 1,
                'is_free': True,
                'unit_cost': 0.00,
                'shipping_cost': 3.00,
                'author': 'Ghana Health Service',
                'tags': ['breast cancer', 'awareness', 'screening', 'poster'],
                'is_featured': True,
            },
            {
                'title': 'Nutrition During Cancer Treatment',
                'description': 'Practical guide for maintaining good nutrition during cancer treatment.',
                'detailed_description': 'This 32-page booklet provides practical advice on eating well during cancer treatment, managing side effects like nausea and loss of appetite, and includes Ghanaian-friendly recipes and food suggestions.',
                'material_format': 'booklet',
                'category': 'nutrition-wellness',
                'target_audience': ['patients', 'caregivers'],
                'dimensions': '6 x 9 inches',
                'pages': 32,
                'language': 'en',
                'availability_status': 'available',
                'stock_quantity': 300,
                'max_order_quantity': 20,
                'min_order_quantity': 1,
                'is_free': True,
                'unit_cost': 0.00,
                'shipping_cost': 4.00,
                'author': 'Ghana Nutrition Association',
                'tags': ['nutrition', 'treatment', 'recipes', 'side effects'],
                'is_featured': True,
            },
            {
                'title': 'Cervical Cancer Prevention Cards',
                'description': 'Set of information cards about cervical cancer prevention and HPV vaccination.',
                'detailed_description': 'Pack of 10 laminated cards (4x6 inches each) with key information about cervical cancer prevention, HPV vaccination, and screening guidelines. Perfect for community health workers and educational outreach.',
                'material_format': 'card',
                'category': 'cervical-cancer',
                'target_audience': ['healthcare_providers', 'general'],
                'dimensions': '4 x 6 inches (pack of 10)',
                'language': 'en',
                'availability_status': 'available',
                'stock_quantity': 150,
                'max_order_quantity': 15,
                'min_order_quantity': 1,
                'is_free': True,
                'unit_cost': 0.00,
                'shipping_cost': 2.50,
                'author': 'WHO Ghana Office',
                'tags': ['cervical cancer', 'prevention', 'HPV', 'vaccination', 'cards'],
            },
            {
                'title': 'Caregiver Support Handbook',
                'description': 'Comprehensive guide for family members and friends caring for cancer patients.',
                'detailed_description': 'This 64-page handbook addresses the unique challenges faced by caregivers, including emotional support, practical care tips, self-care strategies, and resources for additional help in Ghana.',
                'material_format': 'booklet',
                'category': 'caregivers-resources',
                'target_audience': ['caregivers', 'families'],
                'dimensions': '8.5 x 11 inches',
                'pages': 64,
                'language': 'en',
                'availability_status': 'available',
                'stock_quantity': 250,
                'max_order_quantity': 15,
                'min_order_quantity': 1,
                'is_free': True,
                'unit_cost': 0.00,
                'shipping_cost': 6.00,
                'author': 'Ghana Cancer Lifeline',
                'tags': ['caregivers', 'support', 'family', 'emotional care'],
                'is_featured': True,
            },
            {
                'title': 'Childhood Cancer Awareness Flyer',
                'description': 'Informational flyer about childhood cancer signs and symptoms.',
                'detailed_description': 'Tri-fold flyer highlighting early warning signs of childhood cancer, when to seek medical attention, and available treatment centers in Ghana. Designed for parents, teachers, and healthcare workers.',
                'material_format': 'flyer',
                'category': 'childhood-cancer',
                'target_audience': ['families', 'healthcare_providers', 'general'],
                'dimensions': '8.5 x 11 inches (tri-fold)',
                'language': 'en',
                'availability_status': 'available',
                'stock_quantity': 1000,
                'max_order_quantity': 50,
                'min_order_quantity': 5,
                'is_free': True,
                'unit_cost': 0.00,
                'shipping_cost': 1.50,
                'author': 'Ghana Pediatric Society',
                'tags': ['childhood cancer', 'awareness', 'symptoms', 'flyer'],
            },
            {
                'title': 'Prostate Health Information Kit',
                'description': 'Educational kit containing booklet, poster, and information cards about prostate health.',
                'detailed_description': 'Complete educational kit including a 24-page booklet on prostate health, an A3 poster for display, and 5 information cards. Covers prostate cancer prevention, screening guidelines, and treatment options.',
                'material_format': 'kit',
                'category': 'prostate-cancer',
                'target_audience': ['patients', 'healthcare_providers'],
                'dimensions': 'Kit box: 9 x 12 x 2 inches',
                'language': 'en',
                'availability_status': 'limited',
                'stock_quantity': 75,
                'max_order_quantity': 5,
                'min_order_quantity': 1,
                'is_free': False,
                'unit_cost': 15.00,
                'shipping_cost': 8.00,
                'author': 'Ghana Urological Association',
                'tags': ['prostate', 'men health', 'screening', 'kit'],
                'is_new': True,
            },
            {
                'title': 'Cancer Prevention Checklist',
                'description': 'Simple checklist for cancer prevention and early detection.',
                'detailed_description': 'One-page laminated checklist with actionable steps for cancer prevention, including lifestyle modifications, screening schedules, and warning signs to watch for.',
                'material_format': 'checklist',
                'category': 'prevention-screening',
                'target_audience': ['general', 'patients'],
                'dimensions': '8.5 x 11 inches',
                'language': 'en',
                'availability_status': 'available',
                'stock_quantity': 800,
                'max_order_quantity': 30,
                'min_order_quantity': 1,
                'is_free': True,
                'unit_cost': 0.00,
                'shipping_cost': 1.00,
                'author': 'Ghana Cancer Registry',
                'tags': ['prevention', 'checklist', 'screening', 'lifestyle'],
            },
            {
                'title': 'Mental Health and Cancer DVD',
                'description': 'Educational DVD about coping with the emotional aspects of cancer.',
                'detailed_description': 'Professional DVD (45 minutes) featuring interviews with cancer survivors, mental health professionals, and family members. Addresses anxiety, depression, and coping strategies during cancer treatment.',
                'material_format': 'dvd',
                'category': 'mental-health-support',
                'target_audience': ['patients', 'families', 'healthcare_providers'],
                'language': 'en',
                'availability_status': 'available',
                'stock_quantity': 100,
                'max_order_quantity': 3,
                'min_order_quantity': 1,
                'is_free': False,
                'unit_cost': 25.00,
                'shipping_cost': 5.00,
                'author': 'Ghana Mental Health Authority',
                'tags': ['mental health', 'coping', 'emotional support', 'DVD'],
            },
            {
                'title': 'Treatment Options Infographic',
                'description': 'Visual guide to different cancer treatment options available in Ghana.',
                'detailed_description': 'Large format infographic (A1 size) illustrating various cancer treatment modalities including surgery, chemotherapy, radiation therapy, and supportive care. Includes information about treatment centers in Ghana.',
                'material_format': 'infographic',
                'category': 'treatment-information',
                'target_audience': ['patients', 'healthcare_providers'],
                'dimensions': 'A1 (23.4 x 33.1 inches)',
                'language': 'en',
                'availability_status': 'available',
                'stock_quantity': 120,
                'max_order_quantity': 5,
                'min_order_quantity': 1,
                'is_free': True,
                'unit_cost': 0.00,
                'shipping_cost': 4.50,
                'author': 'Ghana College of Physicians',
                'tags': ['treatment', 'infographic', 'therapy options', 'medical centers'],
            },
        ]

        # Create orderable materials
        created_count = 0
        for material_data in materials_data:
            category_slug = material_data.pop('category')
            category = categories[category_slug]
            
            slug = slugify(material_data['title'])
            
            material, created = OrderableMaterial.objects.get_or_create(
                slug=slug,
                defaults={
                    **material_data,
                    'category': category,
                    'keywords': ' '.join(material_data.get('tags', [])),
                }
            )
            
            if created:
                created_count += 1
                self.stdout.write(f'Created material: {material.title}')

        self.stdout.write(
            self.style.SUCCESS(
                f'Successfully populated {created_count} orderable materials'
            )
        )