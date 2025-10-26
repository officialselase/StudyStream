from django.core.management.base import BaseCommand
from django.utils.text import slugify
from content.models import ResourceCategory, EducationalResource
from django.utils import timezone

class Command(BaseCommand):
    help = 'Populate cancer types educational content'

    def handle(self, *args, **options):
        self.stdout.write('Creating cancer types content...')
        
        # Create cancer types category
        cancer_types_category, created = ResourceCategory.objects.get_or_create(
            slug='cancer-types',
            defaults={
                'name': 'Cancer Types',
                'description': 'Comprehensive information about different types of cancer',
                'icon': 'microscope',
                'color': 'purple',
                'sort_order': 3,
                'is_active': True
            }
        )
        
        if created:
            self.stdout.write(f'Created category: {cancer_types_category.name}')
        
        # Cancer types data
        cancer_types = [
            {
                'title': 'Breast Cancer',
                'description': 'Comprehensive guide to breast cancer, including symptoms, diagnosis, treatment options, and support resources available in Ghana.',
                'tags': ['breast-cancer', 'women-health', 'screening', 'treatment', 'ghana-healthcare'],
            },
            {
                'title': 'Cervical Cancer', 
                'description': 'Essential information about cervical cancer prevention, screening, and treatment options available in Ghana.',
                'tags': ['cervical-cancer', 'hpv', 'screening', 'prevention', 'women-health'],
            },
            {
                'title': 'Prostate Cancer',
                'description': 'Complete guide to prostate cancer for men in Ghana, covering symptoms, screening, treatment, and support resources.',
                'tags': ['prostate-cancer', 'men-health', 'screening', 'treatment', 'ghana-healthcare'],
            },
            {
                'title': 'Liver Cancer',
                'description': 'Understanding liver cancer causes, symptoms, and treatment options with focus on hepatitis B prevention in Ghana.',
                'tags': ['liver-cancer', 'hepatitis-b', 'prevention', 'vaccination', 'ghana-healthcare'],
            },
            {
                'title': 'Colorectal Cancer',
                'description': 'Comprehensive information about colorectal cancer screening, symptoms, and treatment options available in Ghana.',
                'tags': ['colorectal-cancer', 'screening', 'colonoscopy', 'prevention', 'ghana-healthcare'],
            },
            {
                'title': 'Lung Cancer',
                'description': 'Understanding lung cancer types, causes, symptoms, and treatment options with emphasis on smoking cessation in Ghana.',
                'tags': ['lung-cancer', 'smoking-cessation', 'screening', 'prevention', 'ghana-healthcare'],
            }
        ]
        
        # Create resources
        for cancer_type in cancer_types:
            content = f"""# {cancer_type['title']}: A Comprehensive Guide

## Overview
{cancer_type['description']}

## What is {cancer_type['title']}?
{cancer_type['title']} is a type of cancer that requires specialized understanding and care. This guide provides essential information for patients, families, and caregivers in Ghana.

## Risk Factors
Understanding risk factors can help with prevention and early detection:
- Age and gender-specific factors
- Genetic predisposition  
- Lifestyle factors
- Environmental exposures
- Medical history

## Signs and Symptoms
Early detection is crucial. Watch for these warning signs:
- Changes in normal body functions
- Persistent symptoms lasting more than 2 weeks
- Unexplained weight loss
- Fatigue that doesn't improve with rest
- Pain that persists or worsens

## Healthcare Facilities in Ghana

### Major Cancer Centers
- **Korle-Bu Teaching Hospital** (Accra) - Phone: +233 30 2665401
- **Komfo Anokye Teaching Hospital** (Kumasi) - Phone: +233 32 2022308  
- **Tamale Teaching Hospital** (Tamale) - Phone: +233 37 2022687

### Private Healthcare Options
- Trust Hospital (Accra)
- Nyaho Medical Centre (Accra)
- SG Hospital (Kumasi)

## Support Resources
- Ghana Cancer Society
- Patient support groups
- Financial assistance programs
- National Health Insurance Scheme coverage

Remember: This information is for educational purposes only. Always consult with qualified healthcare professionals for personalized medical advice and treatment decisions."""

            resource, created = EducationalResource.objects.get_or_create(
                slug=slugify(cancer_type['title']),
                defaults={
                    'title': cancer_type['title'],
                    'description': cancer_type['description'],
                    'content': content,
                    'resource_type': 'guide',
                    'category': cancer_types_category,
                    'target_audience': ['patients', 'survivors', 'caregivers', 'families'],
                    'difficulty_level': 'intermediate',
                    'author': 'Ghana Cancer Lifeline Medical Team',
                    'reviewed_by': 'Dr. Medical Reviewer',
                    'tags': cancer_type['tags'],
                    'is_published': True,
                    'is_featured': True,
                    'published_at': timezone.now(),
                }
            )
            
            if created:
                self.stdout.write(f'Created resource: {resource.title}')
            else:
                self.stdout.write(f'Resource already exists: {resource.title}')
        
        self.stdout.write(self.style.SUCCESS('Successfully populated cancer types content!'))