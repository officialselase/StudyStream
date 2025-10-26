from django.core.management.base import BaseCommand
from django.utils.text import slugify
from content.models import ResourceCategory, EducationalResource
from django.utils import timezone

class Command(BaseCommand):
    help = 'Populate healthcare navigation content for Ghana'

    def handle(self, *args, **options):
        self.stdout.write('Creating healthcare navigation category...')
        
        # Create or get the Healthcare Navigation category
        nav_category, created = ResourceCategory.objects.get_or_create(
            name='Healthcare Navigation',
            defaults={
                'description': 'Guides for navigating the healthcare system in Ghana',
                'slug': 'healthcare-navigation',
                'icon': 'map',
                'color': 'teal',
                'sort_order': 6,
            }
        )
        
        if created:
            self.stdout.write(f'Created category: {nav_category.name}')

        self.stdout.write('Creating navigation resources...')
        
        # Healthcare navigation resources
        resources_data = [
            {
                'title': 'Navigating Cancer Care in Ghana: A Complete Guide',
                'description': 'Comprehensive guide to accessing and navigating cancer care services in Ghana.',
                'content': '''# Navigating Cancer Care in Ghana: A Complete Guide

Getting a cancer diagnosis can be overwhelming, and navigating the healthcare system adds another layer of complexity. This guide will help you understand how to access quality cancer care in Ghana.

## Understanding Ghana's Healthcare System

### Public Healthcare System
Ghana's public healthcare system is organized into three levels:

#### Primary Level (Community Health)
- **Community Health Planning and Services (CHPS)**
- **Health Centres**
- **Polyclinics**
- First point of contact for health issues
- Basic screening and referrals

#### Secondary Level (District/Regional)
- **District Hospitals**
- **Regional Hospitals**
- More specialized services
- Some cancer treatments available

#### Tertiary Level (National Referral)
- **Teaching Hospitals**
- **Specialist Hospitals**
- Most advanced cancer care
- Research and training facilities

### Major Cancer Treatment Centers

#### Korle-Bu Teaching Hospital (Accra)
- **Location**: Accra, Greater Accra Region
- **Services**: Comprehensive cancer care, chemotherapy, radiation therapy, surgery
- **Specialties**: All cancer types, clinical trials
- **Contact**: +233 30 2665401
- **How to Access**: Referral from lower-level facility or direct visit to emergency

#### Komfo Anokye Teaching Hospital (Kumasi)
- **Location**: Kumasi, Ashanti Region
- **Services**: Full cancer treatment services, specialized oncology units
- **Specialties**: Surgical oncology, medical oncology, radiation therapy
- **Contact**: +233 32 2022308
- **Coverage Area**: Northern Ghana, Ashanti, and surrounding regions

#### 37 Military Hospital (Accra)
- **Location**: Accra, Greater Accra Region
- **Services**: Modern cancer treatment facilities, preventive care
- **Specialties**: Early detection, comprehensive treatment
- **Access**: Open to civilians, insurance accepted

## Step-by-Step Navigation Guide

### Step 1: Initial Consultation and Diagnosis

#### If You Suspect Cancer
1. **Visit your nearest health facility**
   - Start with a health center or polyclinic
   - Explain your symptoms clearly
   - Request appropriate screening tests

2. **Get a referral if needed**
   - Most cancer treatments require referral
   - Ensure referral letter includes all relevant information
   - Ask for copies of all test results

#### What to Bring to Appointments
- **National Health Insurance Card**
- **Identification documents**
- **Previous medical records**
- **List of current medications**
- **Family medical history**
- **Support person** (family member or friend)

### Step 2: Understanding Your Diagnosis

#### Questions to Ask Your Doctor
- What type of cancer do I have?
- What stage is the cancer?
- What are my treatment options?
- What are the side effects of each treatment?
- How long will treatment take?
- What is my prognosis?
- What support services are available?

### Step 3: Treatment Planning

#### Assembling Your Care Team
Your cancer care team may include:
- **Medical Oncologist**: Manages chemotherapy and overall treatment
- **Surgical Oncologist**: Performs cancer surgery
- **Radiation Oncologist**: Manages radiation therapy
- **Nurses**: Provide day-to-day care and support
- **Social Workers**: Help with practical and emotional support

#### Treatment Coordination
1. **Create a treatment calendar**
   - Mark all appointment dates
   - Include preparation requirements
   - Plan for recovery time

2. **Arrange transportation**
   - Treatment centers may be far from home
   - Consider staying near the hospital during intensive treatment
   - Ask about patient accommodation services

## Financial Navigation

### National Health Insurance Scheme (NHIS)
- **Coverage**: Covers many cancer treatments
- **Limitations**: May not cover all medications or procedures
- **Process**: Ensure your NHIS is active and up-to-date

### Out-of-Pocket Expenses
Common costs not covered by insurance:
- Some chemotherapy drugs
- Certain diagnostic tests
- Private room accommodations
- Transportation and meals

## Emergency Situations

### When to Seek Immediate Care
- **Severe pain**: Uncontrolled pain that interferes with daily activities
- **High fever**: Temperature above 38°C (100.4°F)
- **Difficulty breathing**: Shortness of breath or chest pain
- **Severe nausea/vomiting**: Unable to keep food or fluids down

### Emergency Contacts
- **Hospital emergency departments**: Available 24/7 at major hospitals
- **National emergency number**: 193 or 112
- **Your oncologist's emergency line**: Get this number from your care team

## Rights as a Patient

### Your Healthcare Rights
- **Right to information**: Understand your diagnosis and treatment options
- **Right to consent**: Make informed decisions about your care
- **Right to privacy**: Confidentiality of your medical information
- **Right to quality care**: Receive appropriate and timely treatment

## Remember

Navigating cancer care in Ghana requires patience, persistence, and good organization. Don't hesitate to ask for help from healthcare providers, social workers, and support organizations. You are not alone in this journey.''',
                'category': nav_category,
                'resource_type': 'guide',
                'target_audience': ['patients', 'families', 'caregivers'],
                'difficulty_level': 'beginner',
                'author': 'Ghana Cancer Lifeline Navigation Team',
                'tags': ['healthcare navigation', 'ghana', 'hospitals', 'insurance', 'treatment planning'],
                'is_featured': True,
            }
        ]

        # Create resources
        for resource_data in resources_data:
            resource, created = EducationalResource.objects.get_or_create(
                title=resource_data['title'],
                defaults={
                    'slug': slugify(resource_data['title']),
                    'description': resource_data['description'],
                    'content': resource_data['content'],
                    'category': resource_data['category'],
                    'resource_type': resource_data['resource_type'],
                    'target_audience': resource_data['target_audience'],
                    'difficulty_level': resource_data['difficulty_level'],
                    'author': resource_data['author'],
                    'tags': resource_data['tags'],
                    'is_published': True,
                    'is_featured': resource_data['is_featured'],
                    'published_at': timezone.now(),
                }
            )
            
            if created:
                self.stdout.write(f'Created resource: {resource.title}')

        self.stdout.write(
            self.style.SUCCESS('Successfully populated healthcare navigation content!')
        )