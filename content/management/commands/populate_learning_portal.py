from django.core.management.base import BaseCommand
from django.utils.text import slugify
from django.utils import timezone
from content.models import (
    ResourceCategory, LearningCourse, CourseModule, CourseLessson, 
    LearningMaterial
)

class Command(BaseCommand):
    help = 'Populate learning portal with sample courses and materials'

    def handle(self, *args, **options):
        self.stdout.write('Populating learning portal data...')
        
        # Get or create categories
        oncology_category, _ = ResourceCategory.objects.get_or_create(
            slug='oncology-education',
            defaults={
                'name': 'Oncology Education',
                'description': 'Educational content about cancer and oncology',
                'icon': 'graduation-cap',
                'color': 'blue',
                'sort_order': 1
            }
        )
        
        patient_care_category, _ = ResourceCategory.objects.get_or_create(
            slug='patient-care',
            defaults={
                'name': 'Patient Care',
                'description': 'Resources for patient care and support',
                'icon': 'heart',
                'color': 'red',
                'sort_order': 2
            }
        )
        
        # Create sample courses
        courses_data = [
            {
                'title': 'Introduction to Cancer Biology',
                'description': 'A comprehensive introduction to the fundamental concepts of cancer biology, including cell division, tumor formation, and metastasis.',
                'detailed_description': 'This course provides healthcare professionals and students with a solid foundation in cancer biology. Topics covered include normal cell cycle regulation, oncogenes and tumor suppressor genes, DNA repair mechanisms, and the hallmarks of cancer. The course is designed to be accessible to those with basic biology knowledge.',
                'level': 'beginner',
                'duration_hours': 8,
                'category': oncology_category,
                'learning_objectives': [
                    'Understand the basic mechanisms of cell division and growth control',
                    'Identify key oncogenes and tumor suppressor genes',
                    'Explain the process of tumor formation and progression',
                    'Describe the hallmarks of cancer',
                    'Understand DNA repair mechanisms and their role in cancer prevention'
                ],
                'prerequisites': ['Basic biology knowledge', 'High school level chemistry'],
                'target_audience': ['healthcare_providers', 'general'],
                'instructor_name': 'Dr. Sarah Mensah',
                'instructor_bio': 'Dr. Mensah is a leading oncologist at Korle-Bu Teaching Hospital with over 15 years of experience in cancer research and treatment.',
                'instructor_credentials': 'MD, PhD in Oncology, University of Ghana Medical School',
                'is_featured': True,
                'status': 'published',
                'published_at': timezone.now()
            },
            {
                'title': 'Cancer Prevention and Early Detection',
                'description': 'Learn about cancer prevention strategies and early detection methods that can save lives.',
                'detailed_description': 'This course focuses on evidence-based cancer prevention strategies and early detection methods. Participants will learn about lifestyle factors that influence cancer risk, screening guidelines, and how to communicate effectively with patients about prevention.',
                'level': 'intermediate',
                'duration_hours': 6,
                'category': patient_care_category,
                'learning_objectives': [
                    'Identify major risk factors for common cancers',
                    'Understand evidence-based prevention strategies',
                    'Learn current screening guidelines for major cancers',
                    'Develop skills in patient education about cancer prevention',
                    'Understand the role of genetics in cancer risk'
                ],
                'prerequisites': ['Basic medical knowledge'],
                'target_audience': ['healthcare_providers', 'patients', 'caregivers'],
                'instructor_name': 'Dr. Kwame Asante',
                'instructor_bio': 'Dr. Asante is a preventive medicine specialist and public health expert with extensive experience in cancer prevention programs.',
                'instructor_credentials': 'MD, MPH, Ghana College of Physicians and Surgeons',
                'is_featured': True,
                'status': 'published',
                'published_at': timezone.now()
            },
            {
                'title': 'Chemotherapy Fundamentals',
                'description': 'Understanding chemotherapy drugs, mechanisms of action, and patient management.',
                'detailed_description': 'This advanced course covers the principles of chemotherapy treatment, including drug classifications, mechanisms of action, dosing considerations, and management of side effects. Designed for healthcare professionals involved in cancer care.',
                'level': 'advanced',
                'duration_hours': 12,
                'category': oncology_category,
                'learning_objectives': [
                    'Classify chemotherapy drugs by mechanism of action',
                    'Understand pharmacokinetics and pharmacodynamics of cancer drugs',
                    'Learn dosing calculations and adjustment strategies',
                    'Identify and manage common side effects',
                    'Understand combination therapy principles'
                ],
                'prerequisites': ['Medical degree or nursing qualification', 'Basic pharmacology knowledge'],
                'target_audience': ['healthcare_providers'],
                'instructor_name': 'Prof. Akosua Busia',
                'instructor_bio': 'Professor Busia is the Head of Medical Oncology at the National Centre for Radiotherapy and Nuclear Medicine.',
                'instructor_credentials': 'MD, PhD, Fellow of the Ghana College of Physicians and Surgeons',
                'is_featured': False,
                'status': 'published',
                'published_at': timezone.now()
            },
            {
                'title': 'Supporting Cancer Patients and Families',
                'description': 'A guide for caregivers on providing emotional and practical support to cancer patients.',
                'detailed_description': 'This course is designed for family members, friends, and professional caregivers who support cancer patients. It covers communication skills, emotional support strategies, practical care tips, and self-care for caregivers.',
                'level': 'beginner',
                'duration_hours': 4,
                'category': patient_care_category,
                'learning_objectives': [
                    'Develop effective communication skills with cancer patients',
                    'Learn strategies for providing emotional support',
                    'Understand practical aspects of cancer care',
                    'Recognize signs of caregiver burnout',
                    'Access community resources and support services'
                ],
                'prerequisites': [],
                'target_audience': ['caregivers', 'families', 'general'],
                'instructor_name': 'Mrs. Ama Osei',
                'instructor_bio': 'Mrs. Osei is a certified oncology social worker with 20 years of experience supporting cancer patients and families.',
                'instructor_credentials': 'MSW, Certified Oncology Social Worker',
                'is_featured': True,
                'status': 'published',
                'published_at': timezone.now()
            }
        ]
        
        created_courses = []
        for course_data in courses_data:
            course, created = LearningCourse.objects.get_or_create(
                slug=slugify(course_data['title']),
                defaults=course_data
            )
            if created:
                self.stdout.write(f'Created course: {course.title}')
                created_courses.append(course)
            else:
                self.stdout.write(f'Course already exists: {course.title}')
        
        # Create modules and lessons for the first course
        if created_courses:
            intro_course = created_courses[0]  # Introduction to Cancer Biology
            
            modules_data = [
                {
                    'title': 'Cell Biology Fundamentals',
                    'description': 'Basic concepts of cell structure and function',
                    'sort_order': 1,
                    'duration_minutes': 120,
                    'lessons': [
                        {
                            'title': 'Cell Structure and Organelles',
                            'description': 'Overview of cellular components and their functions',
                            'lesson_type': 'video',
                            'sort_order': 1,
                            'duration_minutes': 30,
                            'content': 'This lesson covers the basic structure of cells, including the nucleus, mitochondria, endoplasmic reticulum, and other organelles. Understanding cellular structure is fundamental to understanding how cancer develops.',
                            'video_url': 'https://example.com/cell-structure-video'
                        },
                        {
                            'title': 'Cell Cycle and Division',
                            'description': 'How cells grow and divide normally',
                            'lesson_type': 'reading',
                            'sort_order': 2,
                            'duration_minutes': 45,
                            'content': 'The cell cycle is a highly regulated process that controls when and how cells divide. This lesson explains the phases of the cell cycle (G1, S, G2, M) and the checkpoints that ensure proper cell division. Understanding normal cell division is crucial for understanding what goes wrong in cancer.',
                        },
                        {
                            'title': 'DNA Structure and Replication',
                            'description': 'The molecular basis of heredity',
                            'lesson_type': 'interactive',
                            'sort_order': 3,
                            'duration_minutes': 45,
                            'content': 'DNA carries the genetic information that controls cell function. This lesson covers DNA structure, replication, and repair mechanisms. Mutations in DNA are the fundamental cause of cancer.',
                        }
                    ]
                },
                {
                    'title': 'Cancer Development',
                    'description': 'How normal cells become cancerous',
                    'sort_order': 2,
                    'duration_minutes': 180,
                    'lessons': [
                        {
                            'title': 'Oncogenes and Tumor Suppressors',
                            'description': 'Key genes involved in cancer development',
                            'lesson_type': 'video',
                            'sort_order': 1,
                            'duration_minutes': 60,
                            'content': 'Oncogenes promote cell growth, while tumor suppressor genes prevent uncontrolled growth. This lesson explains how mutations in these genes lead to cancer.',
                            'video_url': 'https://example.com/oncogenes-video'
                        },
                        {
                            'title': 'The Hallmarks of Cancer',
                            'description': 'Six key characteristics of cancer cells',
                            'lesson_type': 'reading',
                            'sort_order': 2,
                            'duration_minutes': 60,
                            'content': 'Cancer cells acquire specific capabilities that allow them to grow and spread. This lesson covers the six hallmarks of cancer: self-sufficiency in growth signals, insensitivity to anti-growth signals, evading apoptosis, limitless replicative potential, sustained angiogenesis, and tissue invasion and metastasis.',
                        },
                        {
                            'title': 'Metastasis Process',
                            'description': 'How cancer spreads to other parts of the body',
                            'lesson_type': 'interactive',
                            'sort_order': 3,
                            'duration_minutes': 60,
                            'content': 'Metastasis is the process by which cancer cells spread from the primary tumor to distant sites. This lesson explains the steps involved in metastasis and why it makes cancer so dangerous.',
                        }
                    ]
                }
            ]
            
            for module_data in modules_data:
                lessons_data = module_data.pop('lessons')
                module, created = CourseModule.objects.get_or_create(
                    course=intro_course,
                    title=module_data['title'],
                    defaults=module_data
                )
                
                if created:
                    self.stdout.write(f'Created module: {module.title}')
                    
                    for lesson_data in lessons_data:
                        lesson, created = CourseLessson.objects.get_or_create(
                            module=module,
                            title=lesson_data['title'],
                            defaults=lesson_data
                        )
                        if created:
                            self.stdout.write(f'  Created lesson: {lesson.title}')
        
        # Create sample learning materials
        materials_data = [
            {
                'title': 'Cancer Prevention Checklist',
                'description': 'A comprehensive checklist for cancer prevention strategies',
                'material_type': 'checklist',
                'category': patient_care_category,
                'tags': ['prevention', 'checklist', 'lifestyle'],
                'target_audience': ['patients', 'general'],
                'file_url': 'https://example.com/cancer-prevention-checklist.pdf',
                'file_size_mb': 0.5,
                'is_featured': True
            },
            {
                'title': 'Understanding Your Cancer Diagnosis',
                'description': 'A guide to help patients understand their cancer diagnosis and treatment options',
                'material_type': 'pdf',
                'category': patient_care_category,
                'tags': ['diagnosis', 'patient-education', 'treatment'],
                'target_audience': ['patients', 'families'],
                'file_url': 'https://example.com/understanding-diagnosis.pdf',
                'file_size_mb': 2.1,
                'is_featured': True
            },
            {
                'title': 'Chemotherapy Side Effects Management',
                'description': 'Practical tips for managing common chemotherapy side effects',
                'material_type': 'worksheet',
                'category': oncology_category,
                'tags': ['chemotherapy', 'side-effects', 'management'],
                'target_audience': ['patients', 'caregivers'],
                'file_url': 'https://example.com/chemo-side-effects.pdf',
                'file_size_mb': 1.3,
                'is_featured': False
            },
            {
                'title': 'Nutrition During Cancer Treatment',
                'description': 'Nutritional guidelines and meal planning for cancer patients',
                'material_type': 'infographic',
                'category': patient_care_category,
                'tags': ['nutrition', 'diet', 'treatment-support'],
                'target_audience': ['patients', 'caregivers'],
                'file_url': 'https://example.com/nutrition-infographic.pdf',
                'file_size_mb': 0.8,
                'is_featured': True
            },
            {
                'title': 'Cancer Staging Explained',
                'description': 'Understanding cancer stages and what they mean for treatment',
                'material_type': 'presentation',
                'category': oncology_category,
                'tags': ['staging', 'diagnosis', 'treatment-planning'],
                'target_audience': ['healthcare_providers', 'patients'],
                'file_url': 'https://example.com/cancer-staging.pptx',
                'file_size_mb': 5.2,
                'is_featured': False
            }
        ]
        
        for material_data in materials_data:
            material, created = LearningMaterial.objects.get_or_create(
                slug=slugify(material_data['title']),
                defaults=material_data
            )
            if created:
                self.stdout.write(f'Created material: {material.title}')
            else:
                self.stdout.write(f'Material already exists: {material.title}')
        
        self.stdout.write(
            self.style.SUCCESS('Successfully populated learning portal data!')
        )