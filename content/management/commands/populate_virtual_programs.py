from django.core.management.base import BaseCommand
from django.utils import timezone
from datetime import timedelta
from content.models import VirtualProgram, ProgramSeries, ResourceCategory
from django.contrib.auth import get_user_model

User = get_user_model()

class Command(BaseCommand):
    help = 'Populate virtual programs with sample data'

    def handle(self, *args, **options):
        self.stdout.write('Creating virtual programs...')
        
        # Get or create categories
        support_category, _ = ResourceCategory.objects.get_or_create(
            name='Support Groups',
            defaults={
                'slug': 'support-groups',
                'description': 'Support group resources and programs',
                'icon': 'users',
                'color': 'blue'
            }
        )
        
        education_category, _ = ResourceCategory.objects.get_or_create(
            name='Educational Programs',
            defaults={
                'slug': 'educational-programs',
                'description': 'Educational webinars and workshops',
                'icon': 'book-open',
                'color': 'green'
            }
        )
        
        wellness_category, _ = ResourceCategory.objects.get_or_create(
            name='Wellness & Mental Health',
            defaults={
                'slug': 'wellness-mental-health',
                'description': 'Wellness and mental health programs',
                'icon': 'heart',
                'color': 'pink'
            }
        )
        
        # Create program series
        cancer_basics_series, _ = ProgramSeries.objects.get_or_create(
            title='Cancer Basics Education Series',
            defaults={
                'slug': 'cancer-basics-education-series',
                'description': 'A comprehensive series covering the fundamentals of cancer, treatment options, and living with cancer.',
                'category': education_category,
                'host_name': 'Dr. Akosua Mensah',
                'host_organization': 'Ghana Cancer Institute',
                'start_date': timezone.now().date(),
                'end_date': timezone.now().date() + timedelta(days=90),
                'is_featured': True
            }
        )
        
        support_series, _ = ProgramSeries.objects.get_or_create(
            title='Weekly Support Circle',
            defaults={
                'slug': 'weekly-support-circle',
                'description': 'Regular support group meetings for cancer patients, survivors, and caregivers.',
                'category': support_category,
                'host_name': 'Sarah Osei',
                'host_organization': 'Hope Connect Ghana',
                'start_date': timezone.now().date(),
                'is_featured': True
            }
        )
        
        # Create virtual programs
        programs_data = [
            {
                'title': 'Understanding Your Cancer Diagnosis',
                'slug': 'understanding-cancer-diagnosis',
                'description': 'Learn about different types of cancer, staging, and what your diagnosis means for your treatment journey.',
                'detailed_description': '''This comprehensive webinar will help you understand:
                
• Different types of cancer and how they develop
• Cancer staging and grading systems
• Reading your pathology report
• Questions to ask your healthcare team
• Resources available in Ghana

Led by Dr. Akosua Mensah, a leading oncologist at Ghana Cancer Institute, this session provides essential information for newly diagnosed patients and their families.''',
                'program_type': 'webinar',
                'category': education_category,
                'series': cancer_basics_series,
                'start_datetime': timezone.now() + timedelta(days=3, hours=14),  # 3 days from now at 2 PM
                'end_datetime': timezone.now() + timedelta(days=3, hours=15, minutes=30),
                'duration_minutes': 90,
                'host_name': 'Dr. Akosua Mensah',
                'host_title': 'Senior Oncologist',
                'host_bio': 'Dr. Mensah has over 15 years of experience in oncology and is passionate about patient education.',
                'meeting_platform': 'Zoom',
                'agenda': '''14:00 - Welcome and Introductions
14:10 - Understanding Cancer: The Basics
14:30 - Types of Cancer Common in Ghana
14:50 - Reading Your Diagnosis
15:10 - Q&A Session
15:25 - Resources and Next Steps
15:30 - Closing''',
                'target_audience': ['patients', 'families', 'caregivers'],
                'tags': ['diagnosis', 'education', 'basics', 'oncology'],
                'is_featured': True,
                'max_participants': 100,
                'reminder_hours': [24, 2]
            },
            {
                'title': 'Breast Cancer Support Group',
                'slug': 'breast-cancer-support-group',
                'description': 'A safe space for breast cancer patients and survivors to share experiences and support each other.',
                'detailed_description': '''Join our weekly breast cancer support group where you can:

• Share your experiences in a safe, confidential environment
• Connect with others who understand your journey
• Learn coping strategies from peers
• Receive emotional support and encouragement
• Access resources specific to breast cancer

This group is facilitated by Sarah Osei, a breast cancer survivor and certified peer counselor. All stages of diagnosis and treatment are welcome.''',
                'program_type': 'support_group',
                'category': support_category,
                'series': support_series,
                'start_datetime': timezone.now() + timedelta(days=1, hours=18),  # Tomorrow at 6 PM
                'end_datetime': timezone.now() + timedelta(days=1, hours=19, minutes=30),
                'duration_minutes': 90,
                'is_recurring': True,
                'recurrence_type': 'weekly',
                'host_name': 'Sarah Osei',
                'host_title': 'Peer Support Facilitator',
                'host_bio': 'Sarah is a 5-year breast cancer survivor and trained peer counselor who has been facilitating support groups for 3 years.',
                'meeting_platform': 'Zoom',
                'target_audience': ['patients', 'survivors'],
                'tags': ['breast-cancer', 'support-group', 'survivors', 'peer-support'],
                'access_level': 'registered',
                'max_participants': 15,
                'reminder_hours': [24, 1]
            },
            {
                'title': 'Nutrition During Cancer Treatment',
                'slug': 'nutrition-during-treatment',
                'description': 'Learn about maintaining good nutrition during cancer treatment with practical tips for Ghanaian foods.',
                'detailed_description': '''This interactive workshop covers:

• Nutritional needs during cancer treatment
• Managing treatment side effects through diet
• Incorporating traditional Ghanaian foods
• Meal planning and preparation tips
• Supplements and what to avoid
• Recipes and cooking demonstrations

Led by Nutritionist Ama Boateng, this session includes practical demonstrations using local ingredients and culturally appropriate meal suggestions.''',
                'program_type': 'workshop',
                'category': education_category,
                'start_datetime': timezone.now() + timedelta(days=7, hours=10),  # Next week at 10 AM
                'end_datetime': timezone.now() + timedelta(days=7, hours=12),
                'duration_minutes': 120,
                'host_name': 'Ama Boateng',
                'host_title': 'Clinical Nutritionist',
                'host_bio': 'Ama specializes in oncology nutrition and has worked with cancer patients in Ghana for over 8 years.',
                'meeting_platform': 'Zoom',
                'agenda': '''10:00 - Welcome and Overview
10:15 - Nutrition Basics for Cancer Patients
10:45 - Managing Side Effects Through Diet
11:15 - Traditional Ghanaian Foods and Cancer Care
11:45 - Cooking Demonstration
12:00 - Q&A and Resources''',
                'target_audience': ['patients', 'caregivers', 'families'],
                'tags': ['nutrition', 'diet', 'treatment', 'ghanaian-food', 'cooking'],
                'is_featured': True,
                'max_participants': 50,
                'reminder_hours': [48, 24, 2]
            },
            {
                'title': 'Mindfulness and Meditation for Cancer Patients',
                'slug': 'mindfulness-meditation-cancer',
                'description': 'Learn mindfulness techniques to manage stress, anxiety, and improve quality of life during cancer treatment.',
                'detailed_description': '''This gentle meditation session will teach you:

• Basic mindfulness techniques
• Breathing exercises for anxiety
• Body scan meditation
• Dealing with treatment-related stress
• Creating a daily practice
• Adapting techniques for hospital settings

No previous meditation experience required. This session is designed specifically for cancer patients and includes modifications for those with physical limitations.''',
                'program_type': 'meditation',
                'category': wellness_category,
                'start_datetime': timezone.now() + timedelta(days=5, hours=16),  # 5 days from now at 4 PM
                'end_datetime': timezone.now() + timedelta(days=5, hours=17),
                'duration_minutes': 60,
                'host_name': 'Kwame Asante',
                'host_title': 'Mindfulness Instructor',
                'host_bio': 'Kwame is a certified mindfulness instructor who specializes in working with individuals facing health challenges.',
                'meeting_platform': 'Zoom',
                'target_audience': ['patients', 'survivors', 'caregivers'],
                'tags': ['mindfulness', 'meditation', 'stress-relief', 'mental-health', 'wellness'],
                'max_participants': 30,
                'reminder_hours': [24, 1]
            },
            {
                'title': 'Caregiver Self-Care Workshop',
                'slug': 'caregiver-self-care-workshop',
                'description': 'Essential self-care strategies for family members and friends caring for someone with cancer.',
                'detailed_description': '''Caring for a loved one with cancer can be emotionally and physically demanding. This workshop covers:

• Recognizing caregiver burnout
• Setting healthy boundaries
• Self-care strategies that work
• Managing your own emotions
• Communicating with healthcare teams
• Finding support resources
• Balancing caregiving with other responsibilities

This session is specifically designed for family caregivers and includes practical tools you can implement immediately.''',
                'program_type': 'workshop',
                'category': wellness_category,
                'start_datetime': timezone.now() + timedelta(days=10, hours=19),  # 10 days from now at 7 PM
                'end_datetime': timezone.now() + timedelta(days=10, hours=20, minutes=30),
                'duration_minutes': 90,
                'host_name': 'Grace Adjei',
                'host_title': 'Licensed Social Worker',
                'host_bio': 'Grace has 12 years of experience supporting cancer families and specializes in caregiver wellness.',
                'meeting_platform': 'Zoom',
                'target_audience': ['caregivers', 'families'],
                'tags': ['caregivers', 'self-care', 'burnout', 'support', 'wellness'],
                'max_participants': 25,
                'reminder_hours': [48, 24, 2]
            },
            {
                'title': 'Clinical Trials: What You Need to Know',
                'slug': 'clinical-trials-information',
                'description': 'Understanding clinical trials, how to find them, and making informed decisions about participation.',
                'detailed_description': '''This informative session covers:

• What are clinical trials and why they matter
• Types of clinical trials
• Benefits and risks of participation
• How to find relevant trials
• Questions to ask research teams
• Clinical trials available in Ghana
• Patient rights and protections

Dr. Kofi Nyong will explain the clinical trial process in simple terms and help you understand how to evaluate opportunities.''',
                'program_type': 'seminar',
                'category': education_category,
                'start_datetime': timezone.now() + timedelta(days=14, hours=15),  # 2 weeks from now at 3 PM
                'end_datetime': timezone.now() + timedelta(days=14, hours=16, minutes=30),
                'duration_minutes': 90,
                'host_name': 'Dr. Kofi Nyong',
                'host_title': 'Clinical Research Director',
                'host_bio': 'Dr. Nyong leads clinical research at Korle-Bu Teaching Hospital and has extensive experience in cancer clinical trials.',
                'meeting_platform': 'Zoom',
                'target_audience': ['patients', 'families'],
                'tags': ['clinical-trials', 'research', 'treatment-options', 'education'],
                'max_participants': 75,
                'reminder_hours': [72, 24, 2]
            }
        ]
        
        created_count = 0
        for program_data in programs_data:
            program, created = VirtualProgram.objects.get_or_create(
                slug=program_data['slug'],
                defaults={
                    **program_data,
                    'status': 'published',
                    'timezone': 'Africa/Accra',
                    'registration_required': True,
                    'access_level': program_data.get('access_level', 'public'),
                    'is_free': True,
                    'send_reminders': True
                }
            )
            
            if created:
                created_count += 1
                self.stdout.write(f'Created program: {program.title}')
        
        # Update series follower counts
        for series in ProgramSeries.objects.all():
            series.follower_count = series.followers.count()
            series.save()
        
        self.stdout.write(
            self.style.SUCCESS(f'Successfully created {created_count} virtual programs')
        )
        
        # Display summary
        total_programs = VirtualProgram.objects.count()
        upcoming_programs = VirtualProgram.objects.filter(
            start_datetime__gt=timezone.now()
        ).count()
        
        self.stdout.write(f'Total programs: {total_programs}')
        self.stdout.write(f'Upcoming programs: {upcoming_programs}')
        self.stdout.write(f'Program series: {ProgramSeries.objects.count()}')