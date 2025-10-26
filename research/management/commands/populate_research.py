from django.core.management.base import BaseCommand
from research.models import ResearchStudy, ResearchInterest


class Command(BaseCommand):
    help = 'Populate the database with sample research studies and interests'

    def handle(self, *args, **options):
        self.stdout.write('Creating sample research studies...')
        
        # Sample research studies
        studies_data = [
            {
                'title': 'Breast Cancer Treatment Outcomes in Ghana',
                'description': 'A comprehensive study examining treatment outcomes and quality of life for breast cancer patients in Ghana.',
                'detailed_description': '''This observational study aims to understand the effectiveness of current breast cancer treatments in Ghana and identify factors that influence patient outcomes. We will follow participants for 2 years to track treatment response, side effects, and quality of life measures.

The study will help improve cancer care delivery in Ghana by identifying best practices and areas for improvement in the healthcare system.''',
                'study_type': 'observational',
                'status': 'recruiting',
                'min_age': 18,
                'max_age': 75,
                'cancer_types': 'Breast Cancer',
                'eligibility_criteria': '''• Diagnosed with breast cancer within the last 6 months
• Currently receiving or planning to receive treatment in Ghana
• Able to provide informed consent
• Willing to participate in follow-up visits''',
                'exclusion_criteria': '''• Previous cancer diagnosis (other than breast cancer)
• Severe mental health conditions that prevent participation
• Unable to attend regular follow-up appointments''',
                'duration': '2 years',
                'location': 'Accra, Kumasi, Tamale',
                'principal_investigator': 'Dr. Akosua Mensah',
                'institution': 'University of Ghana Medical School',
                'contact_email': 'research@ugms.edu.gh',
                'contact_phone': '+233 30 123 4567',
                'time_commitment': '4 visits over 2 years (every 6 months)',
                'compensation': 'Transportation reimbursement provided',
                'benefits': 'Free cancer screening, access to support groups, contribution to improving cancer care in Ghana',
                'risks': 'Minimal risk - questionnaires and routine medical assessments only',
                'irb_approval': 'UGMS-IRB-2024-001',
            },
            {
                'title': 'Cervical Cancer Prevention Education Program',
                'description': 'Evaluating the effectiveness of community-based cervical cancer prevention education in rural Ghana.',
                'detailed_description': '''This community-based intervention study will test different approaches to cervical cancer prevention education in rural communities across Ghana. Participants will receive education about HPV vaccination, screening, and early detection.

The study aims to identify the most effective methods for increasing cervical cancer awareness and prevention behaviors in rural Ghanaian communities.''',
                'study_type': 'clinical_trial',
                'status': 'recruiting',
                'min_age': 25,
                'max_age': 65,
                'cancer_types': 'Cervical Cancer Prevention',
                'eligibility_criteria': '''• Women aged 25-65 living in rural Ghana
• No previous cervical cancer diagnosis
• Able to attend community education sessions
• Willing to complete surveys and screening''',
                'exclusion_criteria': '''• Previous hysterectomy
• Current pregnancy
• Severe illness preventing participation''',
                'duration': '18 months',
                'location': 'Northern Region, Upper East Region',
                'principal_investigator': 'Dr. Fatima Abdul-Rahman',
                'institution': 'Tamale Teaching Hospital',
                'contact_email': 'prevention.study@tth.gov.gh',
                'contact_phone': '+233 37 202 9876',
                'time_commitment': '6 community sessions + 2 screening visits',
                'compensation': 'Free cervical cancer screening and HPV vaccination',
                'benefits': 'Free health education, screening, vaccination, and health monitoring',
                'risks': 'Minimal risk from educational intervention and routine screening',
                'irb_approval': 'TTH-IRB-2024-003',
                'registration_number': 'PACTR202400001',
            },
            {
                'title': 'Caregiver Support Needs Assessment',
                'description': 'Understanding the support needs and challenges faced by cancer caregivers in Ghana.',
                'detailed_description': '''This survey-based study will explore the experiences, challenges, and support needs of family members and friends who care for cancer patients in Ghana. The research will inform the development of caregiver support programs.

Participants will complete questionnaires about their caregiving experience, stress levels, support needs, and suggestions for improving caregiver resources.''',
                'study_type': 'survey',
                'status': 'recruiting',
                'min_age': 18,
                'max_age': None,
                'cancer_types': 'All Cancer Types',
                'eligibility_criteria': '''• Currently caring for or have cared for a cancer patient in the past 2 years
• Able to complete questionnaires in English or local language
• Willing to participate in optional follow-up interview''',
                'exclusion_criteria': '''• Professional healthcare workers (unless also family caregivers)
• Unable to provide informed consent''',
                'duration': '6 months',
                'location': 'Nationwide (online and in-person options)',
                'principal_investigator': 'Dr. Kwame Asante',
                'institution': 'Ghana Institute of Social Sciences',
                'contact_email': 'caregiver.study@giss.edu.gh',
                'contact_phone': '+233 21 765 4321',
                'time_commitment': '1-2 hours for surveys, optional 1-hour interview',
                'compensation': 'GHS 50 mobile credit for completed surveys',
                'benefits': 'Access to caregiver resources and support group information',
                'risks': 'Minimal risk - may experience emotional discomfort discussing caregiving challenges',
                'irb_approval': 'GISS-IRB-2024-007',
            },
            {
                'title': 'Traditional Medicine and Cancer Care Integration',
                'description': 'Exploring the integration of traditional Ghanaian medicine with modern cancer treatment.',
                'detailed_description': '''This mixed-methods study will examine how traditional medicine practices can be safely integrated with modern cancer treatment in Ghana. The research includes interviews with patients, traditional healers, and oncologists.

The study aims to develop evidence-based guidelines for integrating traditional and modern medicine in cancer care while ensuring patient safety and treatment effectiveness.''',
                'study_type': 'interview',
                'status': 'recruiting',
                'min_age': 18,
                'max_age': None,
                'cancer_types': 'All Cancer Types',
                'eligibility_criteria': '''• Cancer patients who have used or are interested in traditional medicine
• Traditional healers with experience treating cancer patients
• Healthcare providers involved in cancer care
• Able to participate in 60-90 minute interviews''',
                'exclusion_criteria': '''• Unable to provide informed consent
• Severe illness preventing participation in interviews''',
                'duration': '12 months',
                'location': 'Ashanti Region, Greater Accra Region',
                'principal_investigator': 'Dr. Nana Ama Browne',
                'institution': 'Kwame Nkrumah University of Science and Technology',
                'contact_email': 'traditional.medicine@knust.edu.gh',
                'contact_phone': '+233 32 206 0123',
                'time_commitment': '1-2 interviews, 60-90 minutes each',
                'compensation': 'GHS 100 for completed interviews',
                'benefits': 'Contribution to improving culturally appropriate cancer care',
                'risks': 'Minimal risk - potential emotional discomfort discussing health experiences',
                'irb_approval': 'KNUST-IRB-2024-012',
            },
            {
                'title': 'Childhood Cancer Survivor Long-term Health Study',
                'description': 'Long-term follow-up study of childhood cancer survivors in Ghana to assess health outcomes.',
                'detailed_description': '''This longitudinal study will follow childhood cancer survivors to understand long-term health effects and quality of life outcomes. The research will help improve survivorship care and support services.

Participants will undergo regular health assessments and complete questionnaires about their physical health, mental well-being, education, and social functioning.''',
                'study_type': 'observational',
                'status': 'recruiting',
                'min_age': 16,
                'max_age': 35,
                'cancer_types': 'Childhood Cancers (Leukemia, Lymphoma, Brain Tumors, Solid Tumors)',
                'eligibility_criteria': '''• Diagnosed with cancer before age 18
• Completed treatment at least 2 years ago
• Currently in remission
• Able to attend annual follow-up visits''',
                'exclusion_criteria': '''• Active cancer treatment
• Severe cognitive impairment preventing participation
• Unable to provide consent (or parental consent if under 18)''',
                'duration': '5 years',
                'location': 'Korle-Bu Teaching Hospital, Komfo Anokye Teaching Hospital',
                'principal_investigator': 'Dr. Patience Tetteh',
                'institution': 'Ghana Childhood Cancer Foundation',
                'contact_email': 'survivors@gccf.org.gh',
                'contact_phone': '+233 30 278 9012',
                'time_commitment': 'Annual visits (4-6 hours each)',
                'compensation': 'Transportation and meal allowances',
                'benefits': 'Free annual health screening, access to survivorship resources',
                'risks': 'Minimal risk from routine medical examinations and questionnaires',
                'irb_approval': 'KBTH-IRB-2024-018',
                'registration_number': 'PACTR202400005',
            },
            {
                'title': 'Mobile Health App for Cancer Medication Adherence',
                'description': 'Testing a mobile phone app designed to improve medication adherence among cancer patients.',
                'detailed_description': '''This randomized controlled trial will test the effectiveness of a mobile health application designed to help cancer patients remember to take their medications and track side effects.

Half of the participants will use the mobile app while the other half will receive standard care. We will compare medication adherence rates and quality of life between the two groups.''',
                'study_type': 'clinical_trial',
                'status': 'recruiting',
                'min_age': 18,
                'max_age': 70,
                'cancer_types': 'All Cancer Types (on oral medications)',
                'eligibility_criteria': '''• Currently taking oral cancer medications
• Own a smartphone (Android or iPhone)
• Able to use mobile applications
• Willing to be randomized to app or standard care''',
                'exclusion_criteria': '''• Severe cognitive impairment
• No access to smartphone or internet
• Participating in other medication adherence studies''',
                'duration': '6 months',
                'location': 'Accra, Kumasi (with remote monitoring)',
                'principal_investigator': 'Dr. Samuel Oppong',
                'institution': 'Ghana Health Service',
                'contact_email': 'mhealth.study@ghs.gov.gh',
                'contact_phone': '+233 30 234 5678',
                'time_commitment': 'Initial training + monthly check-ins (phone/in-person)',
                'compensation': 'Free mobile data for app usage',
                'benefits': 'Improved medication management, regular health monitoring',
                'risks': 'Minimal risk - potential technical difficulties with app usage',
                'irb_approval': 'GHS-IRB-2024-025',
                'registration_number': 'PACTR202400008',
            }
        ]
        
        created_studies = 0
        for study_data in studies_data:
            study, created = ResearchStudy.objects.get_or_create(
                title=study_data['title'],
                defaults=study_data
            )
            if created:
                created_studies += 1
                self.stdout.write(f'Created study: {study.title}')
            else:
                self.stdout.write(f'Study already exists: {study.title}')
        
        self.stdout.write(
            self.style.SUCCESS(f'Successfully created {created_studies} research studies')
        )
        
        # Create some sample research interests
        self.stdout.write('Creating sample research interests...')
        
        interests_data = [
            {
                'name': 'Akosua Mensah',
                'email': 'akosua.mensah@example.com',
                'phone': '+233 24 123 4567',
                'location': 'Accra, Greater Accra',
                'interest_areas': ['treatment_research', 'quality_of_life'],
                'cancer_types_of_interest': 'Breast Cancer, Ovarian Cancer',
                'cancer_experience': 'survivor',
                'research_experience': 'Participated in a treatment study 2 years ago',
                'willing_to_travel': True,
                'max_travel_distance': '100 km',
                'preferred_study_types': ['clinical_trial', 'observational'],
                'newsletter_subscription': True,
                'contact_frequency': 'immediate',
            },
            {
                'name': 'Kwame Asante',
                'email': 'kwame.asante@example.com',
                'phone': '+233 26 987 6543',
                'location': 'Kumasi, Ashanti Region',
                'interest_areas': ['caregiver_support', 'behavioral_research'],
                'cancer_types_of_interest': 'All types',
                'cancer_experience': 'caregiver',
                'research_experience': 'No previous research participation',
                'willing_to_travel': False,
                'max_travel_distance': '20 km',
                'preferred_study_types': ['survey', 'interview'],
                'newsletter_subscription': True,
                'contact_frequency': 'weekly',
            },
            {
                'name': 'Fatima Abdul-Rahman',
                'email': 'fatima.rahman@example.com',
                'phone': '+233 20 555 7890',
                'location': 'Tamale, Northern Region',
                'interest_areas': ['prevention_research', 'health_disparities'],
                'cancer_types_of_interest': 'Cervical Cancer, Breast Cancer',
                'cancer_experience': 'at_risk',
                'research_experience': 'Participated in community health surveys',
                'willing_to_travel': True,
                'max_travel_distance': '50 km',
                'preferred_study_types': ['survey', 'focus_group'],
                'newsletter_subscription': True,
                'contact_frequency': 'monthly',
            }
        ]
        
        created_interests = 0
        for interest_data in interests_data:
            interest, created = ResearchInterest.objects.get_or_create(
                email=interest_data['email'],
                defaults=interest_data
            )
            if created:
                created_interests += 1
                self.stdout.write(f'Created research interest: {interest.name}')
            else:
                self.stdout.write(f'Research interest already exists: {interest.name}')
        
        self.stdout.write(
            self.style.SUCCESS(f'Successfully created {created_interests} research interests')
        )
        
        self.stdout.write(
            self.style.SUCCESS('Research data population completed!')
        )