from django.core.management.base import BaseCommand
from providers.models import Region, Specialty, HealthcareProvider, ProviderAvailability
from django.utils import timezone

class Command(BaseCommand):
    help = 'Populate the database with sample healthcare providers for Ghana'

    def handle(self, *args, **options):
        self.stdout.write('Creating regions...')
        
        # Create Ghana regions
        regions_data = [
            'Greater Accra', 'Ashanti', 'Western', 'Central', 'Eastern',
            'Northern', 'Upper East', 'Upper West', 'Volta', 'Brong-Ahafo',
            'Western North', 'Ahafo', 'Bono East', 'Oti', 'North East', 'Savannah'
        ]
        
        regions = {}
        for region_name in regions_data:
            region, created = Region.objects.get_or_create(name=region_name)
            regions[region_name] = region
            if created:
                self.stdout.write(f'Created region: {region_name}')
        
        self.stdout.write('Creating specialties...')
        
        # Create medical specialties
        specialties_data = [
            ('Medical Oncology', 'Treatment of cancer with chemotherapy, immunotherapy, and targeted therapy'),
            ('Surgical Oncology', 'Surgical treatment of cancer'),
            ('Radiation Oncology', 'Treatment of cancer with radiation therapy'),
            ('Hematology', 'Treatment of blood cancers and disorders'),
            ('Gynecologic Oncology', 'Treatment of gynecological cancers'),
            ('Pediatric Oncology', 'Treatment of childhood cancers'),
            ('Palliative Care', 'Comfort care and symptom management'),
            ('Breast Surgery', 'Specialized breast cancer surgery'),
            ('Thoracic Surgery', 'Lung and chest cancer surgery'),
            ('Urology', 'Urological cancers treatment'),
        ]
        
        specialties = {}
        for name, description in specialties_data:
            specialty, created = Specialty.objects.get_or_create(
                name=name,
                defaults={'description': description}
            )
            specialties[name] = specialty
            if created:
                self.stdout.write(f'Created specialty: {name}')
        
        self.stdout.write('Creating healthcare providers...')
        
        # Sample healthcare providers
        providers_data = [
            {
                'first_name': 'Kwame', 'last_name': 'Asante', 'provider_type': 'oncologist',
                'hospital_name': 'Korle Bu Teaching Hospital', 'city': 'Accra', 'region': 'Greater Accra',
                'phone': '+233244123456', 'email': 'k.asante@korlebu.edu.gh',
                'years_experience': 15, 'medical_license': 'GMA001234',
                'education': 'MBChB University of Ghana, MD Anderson Fellowship',
                'services_offered': 'Chemotherapy, Immunotherapy, Clinical Trials',
                'specialties': ['Medical Oncology'],
                'is_verified': True,
            },
            {
                'first_name': 'Akosua', 'last_name': 'Mensah', 'provider_type': 'surgeon',
                'hospital_name': 'Komfo Anokye Teaching Hospital', 'city': 'Kumasi', 'region': 'Ashanti',
                'phone': '+233244234567', 'email': 'a.mensah@kath.edu.gh',
                'years_experience': 12, 'medical_license': 'GMA002345',
                'education': 'MBChB KNUST, Surgical Oncology Fellowship',
                'services_offered': 'Breast Surgery, Colorectal Surgery, Minimally Invasive Surgery',
                'specialties': ['Surgical Oncology', 'Breast Surgery'],
                'is_verified': True,
            },
            {
                'first_name': 'Emmanuel', 'last_name': 'Osei', 'provider_type': 'radiologist',
                'hospital_name': 'National Centre for Radiotherapy and Nuclear Medicine', 'city': 'Accra', 'region': 'Greater Accra',
                'phone': '+233244345678', 'email': 'e.osei@ncrnm.gov.gh',
                'years_experience': 18, 'medical_license': 'GMA003456',
                'education': 'MBChB University of Cape Coast, Radiation Oncology Residency',
                'services_offered': 'External Beam Radiation, Brachytherapy, Stereotactic Radiosurgery',
                'specialties': ['Radiation Oncology'],
                'is_verified': True,
            },
            {
                'first_name': 'Abena', 'last_name': 'Boateng', 'provider_type': 'hematologist',
                'hospital_name': 'University of Ghana Medical Centre', 'city': 'Accra', 'region': 'Greater Accra',
                'phone': '+233244456789', 'email': 'a.boateng@ugmc.edu.gh',
                'years_experience': 10, 'medical_license': 'GMA004567',
                'education': 'MBChB University of Ghana, Hematology Fellowship',
                'services_offered': 'Leukemia Treatment, Lymphoma Care, Bone Marrow Transplant',
                'specialties': ['Hematology'],
                'is_verified': True,
            },
            {
                'first_name': 'Yaw', 'last_name': 'Adjei', 'provider_type': 'gynecologist',
                'hospital_name': 'Ridge Hospital', 'city': 'Accra', 'region': 'Greater Accra',
                'phone': '+233244567890', 'email': 'y.adjei@ridgehospital.com',
                'years_experience': 14, 'medical_license': 'GMA005678',
                'education': 'MBChB University of Ghana, Gynecologic Oncology Fellowship',
                'services_offered': 'Ovarian Cancer Surgery, Cervical Cancer Treatment, Hysterectomy',
                'specialties': ['Gynecologic Oncology'],
                'is_verified': True,
            },
            {
                'first_name': 'Ama', 'last_name': 'Darko', 'provider_type': 'pediatric',
                'hospital_name': 'Princess Marie Louise Children\'s Hospital', 'city': 'Accra', 'region': 'Greater Accra',
                'phone': '+233244678901', 'email': 'a.darko@pmlch.gov.gh',
                'years_experience': 8, 'medical_license': 'GMA006789',
                'education': 'MBChB University of Ghana, Pediatric Oncology Fellowship',
                'services_offered': 'Childhood Leukemia, Solid Tumors, Supportive Care',
                'specialties': ['Pediatric Oncology'],
                'is_verified': True,
            },
            {
                'first_name': 'Kofi', 'last_name': 'Amponsah', 'provider_type': 'palliative',
                'hospital_name': 'Hospice Africa Ghana', 'city': 'Accra', 'region': 'Greater Accra',
                'phone': '+233244789012', 'email': 'k.amponsah@hospiceafrica.org.gh',
                'years_experience': 6, 'medical_license': 'GMA007890',
                'education': 'MBChB University of Ghana, Palliative Care Certification',
                'services_offered': 'Pain Management, End-of-Life Care, Family Support',
                'specialties': ['Palliative Care'],
                'is_verified': True,
            },
            {
                'first_name': 'Efua', 'last_name': 'Nyong', 'provider_type': 'oncologist',
                'hospital_name': 'Cape Coast Teaching Hospital', 'city': 'Cape Coast', 'region': 'Central',
                'phone': '+233244890123', 'email': 'e.nyong@ccth.gov.gh',
                'years_experience': 11, 'medical_license': 'GMA008901',
                'education': 'MBChB University of Cape Coast, Medical Oncology Training',
                'services_offered': 'Chemotherapy, Hormonal Therapy, Supportive Care',
                'specialties': ['Medical Oncology'],
                'is_verified': True,
            },
        ]
        
        for provider_data in providers_data:
            # Extract specialties
            specialty_names = provider_data.pop('specialties')
            region_name = provider_data.pop('region')
            
            # Create provider
            provider, created = HealthcareProvider.objects.get_or_create(
                first_name=provider_data['first_name'],
                last_name=provider_data['last_name'],
                hospital_name=provider_data['hospital_name'],
                defaults={
                    **provider_data,
                    'region': regions[region_name],
                    'address': f"{provider_data['hospital_name']}, {provider_data['city']}",
                    'languages_spoken': 'English, Twi',
                    'accepts_new_patients': True,
                    'accepts_insurance': True,
                    'insurance_accepted': 'NHIS, Private Insurance',
                    'consultation_fee_range': 'GHS 100-300',
                    'certifications': 'Ghana Medical Association, West African College of Physicians',
                }
            )
            
            if created:
                # Add specialties
                for specialty_name in specialty_names:
                    if specialty_name in specialties:
                        provider.specialties.add(specialties[specialty_name])
                
                # Add sample availability (Monday to Friday, 8 AM to 5 PM)
                weekdays = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday']
                for day in weekdays:
                    ProviderAvailability.objects.create(
                        provider=provider,
                        day_of_week=day,
                        start_time='08:00',
                        end_time='17:00'
                    )
                
                self.stdout.write(f'Created provider: Dr. {provider.first_name} {provider.last_name}')
        
        self.stdout.write(
            self.style.SUCCESS(
                f'Successfully populated database with {HealthcareProvider.objects.count()} providers, '
                f'{Region.objects.count()} regions, and {Specialty.objects.count()} specialties'
            )
        )