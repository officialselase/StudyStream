from django.core.management.base import BaseCommand
from content.models import ClinicalTrial
from datetime import date, timedelta
import random

class Command(BaseCommand):
    help = 'Populate database with sample clinical trials data'

    def handle(self, *args, **options):
        self.stdout.write('Creating sample clinical trials...')

        # Sample clinical trials data
        trials_data = [
            {
                'nct_id': 'NCT05123456',
                'title': 'A Phase III Study of Immunotherapy in Advanced Breast Cancer',
                'brief_title': 'Immunotherapy for Advanced Breast Cancer',
                'brief_summary': 'This study evaluates the effectiveness of a new immunotherapy drug in treating patients with advanced breast cancer that has not responded to standard treatments.',
                'detailed_description': '''This is a randomized, double-blind, placebo-controlled Phase III clinical trial designed to evaluate the efficacy and safety of an investigational immunotherapy agent in patients with advanced breast cancer.

The study will enroll approximately 600 patients who have previously received at least one line of chemotherapy for metastatic disease. Participants will be randomly assigned to receive either the investigational drug or placebo, in combination with standard care.

The primary endpoint is overall survival, with secondary endpoints including progression-free survival, objective response rate, and quality of life measures.''',
                'primary_purpose': 'Treatment',
                'study_type': 'interventional',
                'phase': 'phase_3',
                'overall_status': 'recruiting',
                'start_date': date.today() - timedelta(days=30),
                'completion_date': date.today() + timedelta(days=730),
                'conditions': ['Breast Cancer', 'Metastatic Breast Cancer', 'Triple Negative Breast Cancer'],
                'interventions': ['Immunotherapy Agent XYZ', 'Standard Chemotherapy', 'Placebo'],
                'keywords': ['breast cancer', 'immunotherapy', 'metastatic', 'phase 3'],
                'minimum_age': '18 Years',
                'maximum_age': '75 Years',
                'gender': 'All',
                'healthy_volunteers': False,
                'eligibility_criteria': '''Inclusion Criteria:
- Histologically confirmed breast cancer
- Metastatic or locally advanced disease
- Previous treatment with at least one chemotherapy regimen
- ECOG performance status 0-1
- Adequate organ function

Exclusion Criteria:
- Active brain metastases
- Previous immunotherapy treatment
- Autoimmune disease requiring systemic treatment
- Pregnancy or breastfeeding''',
                'contact_name': 'Dr. Sarah Johnson, MD',
                'contact_phone': '+1-555-0123',
                'contact_email': 'sarah.johnson@hospital.com',
                'locations': [
                    {'facility': 'University Hospital Cancer Center', 'city': 'New York', 'country': 'United States', 'status': 'Recruiting'},
                    {'facility': 'Memorial Cancer Institute', 'city': 'Houston', 'country': 'United States', 'status': 'Recruiting'},
                    {'facility': 'London Cancer Research Centre', 'city': 'London', 'country': 'United Kingdom', 'status': 'Recruiting'},
                ],
                'lead_sponsor': 'University Hospital System',
                'collaborators': ['National Cancer Institute', 'Breast Cancer Research Foundation'],
                'clinicaltrials_gov_url': 'https://clinicaltrials.gov/ct2/show/NCT05123456',
                'is_available_in_ghana': True,
                'ghana_locations': [
                    {'facility': 'Korle Bu Teaching Hospital', 'city': 'Accra', 'country': 'Ghana', 'status': 'Recruiting'},
                    {'facility': 'Komfo Anokye Teaching Hospital', 'city': 'Kumasi', 'country': 'Ghana', 'status': 'Recruiting'},
                ],
                'ghana_contact_info': '''Ghana Principal Investigator: Dr. Kwame Asante
Phone: +233-24-123-4567
Email: kwame.asante@kbth.gov.gh

Study Coordinator: Mrs. Akosua Mensah
Phone: +233-20-987-6543
Email: akosua.mensah@kbth.gov.gh''',
                'is_featured': True,
            },
            {
                'nct_id': 'NCT05234567',
                'title': 'Phase II Trial of Targeted Therapy in Lung Cancer',
                'brief_title': 'Targeted Therapy for EGFR-Positive Lung Cancer',
                'brief_summary': 'This study tests a new targeted therapy drug for patients with lung cancer that has a specific genetic mutation (EGFR positive).',
                'detailed_description': '''This Phase II clinical trial evaluates the efficacy of a novel EGFR tyrosine kinase inhibitor in patients with advanced non-small cell lung cancer harboring EGFR mutations.

The study aims to enroll 120 patients who have progressed on previous EGFR-targeted therapies. The primary endpoint is objective response rate, with secondary endpoints including progression-free survival, overall survival, and safety profile.

Patients will receive the investigational drug orally once daily until disease progression or unacceptable toxicity.''',
                'primary_purpose': 'Treatment',
                'study_type': 'interventional',
                'phase': 'phase_2',
                'overall_status': 'recruiting',
                'start_date': date.today() - timedelta(days=60),
                'completion_date': date.today() + timedelta(days=540),
                'conditions': ['Non-Small Cell Lung Cancer', 'EGFR Positive Lung Cancer'],
                'interventions': ['EGFR Inhibitor ABC-123', 'Supportive Care'],
                'keywords': ['lung cancer', 'EGFR', 'targeted therapy', 'tyrosine kinase inhibitor'],
                'minimum_age': '18 Years',
                'maximum_age': 'No limit',
                'gender': 'All',
                'healthy_volunteers': False,
                'eligibility_criteria': '''Inclusion Criteria:
- Histologically confirmed NSCLC with EGFR mutation
- Progressive disease on previous EGFR TKI therapy
- Measurable disease per RECIST 1.1
- ECOG performance status 0-2

Exclusion Criteria:
- Previous treatment with the investigational drug
- Symptomatic brain metastases
- Significant cardiac disease
- Active infection''',
                'contact_name': 'Dr. Michael Chen, MD, PhD',
                'contact_phone': '+1-555-0456',
                'contact_email': 'michael.chen@cancercenter.org',
                'locations': [
                    {'facility': 'Comprehensive Cancer Center', 'city': 'Los Angeles', 'country': 'United States', 'status': 'Recruiting'},
                    {'facility': 'Toronto Cancer Institute', 'city': 'Toronto', 'country': 'Canada', 'status': 'Recruiting'},
                ],
                'lead_sponsor': 'Pharmaceutical Company XYZ',
                'collaborators': ['Lung Cancer Research Network'],
                'clinicaltrials_gov_url': 'https://clinicaltrials.gov/ct2/show/NCT05234567',
                'is_available_in_ghana': False,
                'ghana_locations': [],
                'ghana_contact_info': '',
                'is_featured': True,
            },
            {
                'nct_id': 'NCT05345678',
                'title': 'Prevention Study: Lifestyle Intervention for Cancer Survivors',
                'brief_title': 'Lifestyle Intervention for Cancer Survivors',
                'brief_summary': 'This study examines whether a structured lifestyle intervention program can reduce the risk of cancer recurrence in survivors.',
                'detailed_description': '''This randomized controlled trial evaluates the impact of a comprehensive lifestyle intervention program on cancer recurrence rates and quality of life in cancer survivors.

The intervention includes dietary counseling, exercise programs, stress management, and regular health monitoring. Participants will be followed for 3 years to assess outcomes.

The study aims to enroll 500 cancer survivors who have completed primary treatment within the past 2 years.''',
                'primary_purpose': 'Prevention',
                'study_type': 'interventional',
                'phase': 'not_applicable',
                'overall_status': 'recruiting',
                'start_date': date.today() - timedelta(days=90),
                'completion_date': date.today() + timedelta(days=1095),
                'conditions': ['Cancer Survivors', 'Breast Cancer Survivors', 'Colorectal Cancer Survivors'],
                'interventions': ['Lifestyle Intervention Program', 'Standard Follow-up Care'],
                'keywords': ['cancer survivors', 'lifestyle intervention', 'prevention', 'quality of life'],
                'minimum_age': '21 Years',
                'maximum_age': '70 Years',
                'gender': 'All',
                'healthy_volunteers': False,
                'eligibility_criteria': '''Inclusion Criteria:
- Cancer survivor (breast, colorectal, or prostate cancer)
- Completed primary treatment 6-24 months ago
- No evidence of active disease
- Able to participate in physical activity

Exclusion Criteria:
- Metastatic disease
- Serious comorbid conditions
- Unable to attend regular visits
- Pregnancy''',
                'contact_name': 'Dr. Lisa Rodriguez, MD',
                'contact_phone': '+1-555-0789',
                'contact_email': 'lisa.rodriguez@prevention.org',
                'locations': [
                    {'facility': 'Prevention Research Center', 'city': 'Boston', 'country': 'United States', 'status': 'Recruiting'},
                    {'facility': 'Wellness Institute', 'city': 'Seattle', 'country': 'United States', 'status': 'Recruiting'},
                ],
                'lead_sponsor': 'Prevention Research Foundation',
                'collaborators': ['American Cancer Society', 'National Institute of Health'],
                'clinicaltrials_gov_url': 'https://clinicaltrials.gov/ct2/show/NCT05345678',
                'is_available_in_ghana': True,
                'ghana_locations': [
                    {'facility': 'Ghana Institute of Clinical Genetics', 'city': 'Accra', 'country': 'Ghana', 'status': 'Recruiting'},
                ],
                'ghana_contact_info': '''Ghana Site Coordinator: Dr. Ama Osei
Phone: +233-30-123-4567
Email: ama.osei@gicg.org''',
                'is_featured': False,
            },
            {
                'nct_id': 'NCT05456789',
                'title': 'Early Detection Study: AI-Assisted Screening for Cervical Cancer',
                'brief_title': 'AI-Assisted Cervical Cancer Screening',
                'brief_summary': 'This study evaluates the effectiveness of artificial intelligence-assisted screening methods for early detection of cervical cancer.',
                'detailed_description': '''This observational study compares the accuracy of AI-assisted cervical cancer screening with traditional screening methods in detecting precancerous lesions and early-stage cervical cancer.

The study will enroll 2000 women undergoing routine cervical cancer screening. All participants will receive both traditional screening and AI-assisted analysis, with results compared to histological findings.

This research aims to improve early detection rates and reduce false positives in cervical cancer screening programs.''',
                'primary_purpose': 'Screening',
                'study_type': 'observational',
                'phase': 'not_applicable',
                'overall_status': 'recruiting',
                'start_date': date.today() - timedelta(days=45),
                'completion_date': date.today() + timedelta(days=365),
                'conditions': ['Cervical Cancer', 'Cervical Intraepithelial Neoplasia', 'HPV Infection'],
                'interventions': ['AI-Assisted Screening', 'Traditional Pap Smear', 'HPV Testing'],
                'keywords': ['cervical cancer', 'screening', 'artificial intelligence', 'early detection'],
                'minimum_age': '21 Years',
                'maximum_age': '65 Years',
                'gender': 'Female',
                'healthy_volunteers': True,
                'eligibility_criteria': '''Inclusion Criteria:
- Women aged 21-65 years
- Due for routine cervical cancer screening
- Able to provide informed consent

Exclusion Criteria:
- Previous hysterectomy
- Current pregnancy
- History of cervical cancer
- Unable to undergo pelvic examination''',
                'contact_name': 'Dr. Patricia Williams, MD',
                'contact_phone': '+1-555-0321',
                'contact_email': 'patricia.williams@screening.org',
                'locations': [
                    {'facility': 'Women\'s Health Center', 'city': 'Atlanta', 'country': 'United States', 'status': 'Recruiting'},
                    {'facility': 'Community Health Clinic', 'city': 'Phoenix', 'country': 'United States', 'status': 'Recruiting'},
                ],
                'lead_sponsor': 'Digital Health Solutions Inc.',
                'collaborators': ['Women\'s Cancer Research Foundation'],
                'clinicaltrials_gov_url': 'https://clinicaltrials.gov/ct2/show/NCT05456789',
                'is_available_in_ghana': True,
                'ghana_locations': [
                    {'facility': 'Ridge Hospital Women\'s Center', 'city': 'Accra', 'country': 'Ghana', 'status': 'Recruiting'},
                    {'facility': 'Tamale Teaching Hospital', 'city': 'Tamale', 'country': 'Ghana', 'status': 'Recruiting'},
                ],
                'ghana_contact_info': '''Ghana Principal Investigator: Dr. Efua Commey
Phone: +233-24-567-8901
Email: efua.commey@ridgehospital.gov.gh

Research Coordinator: Mrs. Abena Asante
Phone: +233-20-345-6789
Email: abena.asante@ridgehospital.gov.gh''',
                'is_featured': True,
            },
            {
                'nct_id': 'NCT05567890',
                'title': 'Phase I Study of Novel CAR-T Cell Therapy in Blood Cancers',
                'brief_title': 'CAR-T Cell Therapy for Blood Cancers',
                'brief_summary': 'This first-in-human study tests the safety and effectiveness of a new CAR-T cell therapy in patients with relapsed or refractory blood cancers.',
                'detailed_description': '''This Phase I dose-escalation study evaluates the safety, tolerability, and preliminary efficacy of a novel CAR-T cell therapy in patients with relapsed or refractory hematologic malignancies.

The study uses a 3+3 dose escalation design to determine the maximum tolerated dose and recommended Phase II dose. Patients will undergo leukapheresis to collect T cells, which will be genetically modified and expanded before reinfusion.

Primary endpoints include safety and determination of the recommended Phase II dose. Secondary endpoints include overall response rate, duration of response, and pharmacokinetics.''',
                'primary_purpose': 'Treatment',
                'study_type': 'interventional',
                'phase': 'phase_1',
                'overall_status': 'recruiting',
                'start_date': date.today() - timedelta(days=15),
                'completion_date': date.today() + timedelta(days=730),
                'conditions': ['Acute Lymphoblastic Leukemia', 'Diffuse Large B-Cell Lymphoma', 'Multiple Myeloma'],
                'interventions': ['CAR-T Cell Therapy CTL019-X', 'Lymphodepletion Chemotherapy'],
                'keywords': ['CAR-T', 'immunotherapy', 'blood cancer', 'leukemia', 'lymphoma'],
                'minimum_age': '18 Years',
                'maximum_age': '70 Years',
                'gender': 'All',
                'healthy_volunteers': False,
                'eligibility_criteria': '''Inclusion Criteria:
- Relapsed or refractory hematologic malignancy
- Previous treatment with at least 2 standard regimens
- Adequate organ function
- ECOG performance status 0-1

Exclusion Criteria:
- Active CNS involvement
- Previous CAR-T cell therapy
- Active autoimmune disease
- Uncontrolled infection''',
                'contact_name': 'Dr. Robert Kim, MD, PhD',
                'contact_phone': '+1-555-0654',
                'contact_email': 'robert.kim@immunotherapy.org',
                'locations': [
                    {'facility': 'Advanced Immunotherapy Center', 'city': 'San Francisco', 'country': 'United States', 'status': 'Recruiting'},
                    {'facility': 'Blood Cancer Institute', 'city': 'Philadelphia', 'country': 'United States', 'status': 'Recruiting'},
                ],
                'lead_sponsor': 'Immunotherapy Innovations LLC',
                'collaborators': ['Leukemia & Lymphoma Society'],
                'clinicaltrials_gov_url': 'https://clinicaltrials.gov/ct2/show/NCT05567890',
                'is_available_in_ghana': False,
                'ghana_locations': [],
                'ghana_contact_info': '',
                'is_featured': False,
            },
        ]

        # Create trials
        created_count = 0
        for trial_data in trials_data:
            trial, created = ClinicalTrial.objects.get_or_create(
                nct_id=trial_data['nct_id'],
                defaults=trial_data
            )
            
            if created:
                created_count += 1
                # Add some random view counts
                trial.view_count = random.randint(50, 500)
                trial.save()
                
                self.stdout.write(f'Created trial: {trial.nct_id} - {trial.brief_title}')
            else:
                self.stdout.write(f'Trial already exists: {trial.nct_id}')

        self.stdout.write(
            self.style.SUCCESS(f'Successfully created {created_count} clinical trials')
        )