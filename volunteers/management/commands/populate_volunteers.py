from django.core.management.base import BaseCommand
from volunteers.models import VolunteerOpportunity

class Command(BaseCommand):
    help = 'Populate volunteer opportunities with sample data'

    def handle(self, *args, **options):
        volunteer_opportunities = [
            {
                'title': 'Peer Support Volunteer',
                'description': 'Support cancer patients and families through one-on-one conversations and group sessions. Provide emotional support, share experiences, and help navigate the cancer journey.',
                'requirements': [
                    'Personal experience with cancer (as patient, survivor, or caregiver)',
                    'Completed peer support training program',
                    'Strong listening and communication skills',
                    'Commitment to confidentiality and boundaries',
                    'Emotional stability and resilience'
                ],
                'commitment_level': 'medium',
                'location': 'virtual',
                'training_provided': '40-hour comprehensive training program covering active listening, boundaries, crisis intervention, and cultural sensitivity.',
                'skills_needed': ['Active Listening', 'Empathy', 'Communication', 'Cultural Sensitivity'],
                'category': 'peer_support'
            },
            {
                'title': 'Community Health Educator',
                'description': 'Deliver cancer awareness and prevention education in local communities across Ghana. Conduct workshops, health screenings, and awareness campaigns.',
                'requirements': [
                    'Background in health, education, or community work',
                    'Ability to speak local languages (Twi, Ga, or Ewe)',
                    'Comfortable with public speaking',
                    'Reliable transportation',
                    'Commitment to 6-8 hours per month'
                ],
                'commitment_level': 'medium',
                'location': 'multiple',
                'training_provided': 'Monthly training sessions covering cancer prevention, early detection, and community engagement strategies.',
                'skills_needed': ['Public Speaking', 'Health Education', 'Local Languages', 'Community Engagement'],
                'category': 'education'
            },
            {
                'title': 'Technology Support Volunteer',
                'description': 'Help maintain our digital platform and provide technical support to users. Assist with website updates, user support, and digital literacy training.',
                'requirements': [
                    'Basic web development or IT support skills',
                    'Experience with content management systems',
                    'Patient and helpful attitude',
                    'Available during evening hours',
                    'Reliable internet connection'
                ],
                'commitment_level': 'low',
                'location': 'remote',
                'training_provided': 'Platform-specific training and ongoing technical support provided.',
                'skills_needed': ['Web Development', 'IT Support', 'Content Management', 'User Training'],
                'category': 'technology'
            },
            {
                'title': 'Event Coordination Volunteer',
                'description': 'Help organize fundraising events, awareness campaigns, and community gatherings. Coordinate logistics, manage volunteers, and ensure successful events.',
                'requirements': [
                    'Event planning or coordination experience',
                    'Strong organizational skills',
                    'Ability to work with diverse teams',
                    'Flexible schedule for events',
                    'Leadership and communication skills'
                ],
                'commitment_level': 'high',
                'location': 'multiple',
                'training_provided': 'Event management workshops, project management training, and mentoring provided.',
                'skills_needed': ['Event Planning', 'Project Management', 'Leadership', 'Team Coordination'],
                'category': 'events'
            },
            {
                'title': 'Patient Navigator Assistant',
                'description': 'Assist patients in navigating the healthcare system, scheduling appointments, and accessing resources. Provide practical support and advocacy.',
                'requirements': [
                    'Knowledge of Ghana healthcare system',
                    'Strong communication and advocacy skills',
                    'Ability to work with vulnerable populations',
                    'Fluency in English and local languages',
                    'Compassionate and patient demeanor'
                ],
                'commitment_level': 'medium',
                'location': 'accra',
                'training_provided': 'Healthcare navigation training, patient advocacy workshops, and ongoing supervision.',
                'skills_needed': ['Healthcare Navigation', 'Advocacy', 'Communication', 'Cultural Competency'],
                'category': 'patient_support'
            },
            {
                'title': 'Social Media Ambassador',
                'description': 'Help spread awareness about cancer prevention and support through social media platforms. Create content, engage with community, and promote events.',
                'requirements': [
                    'Experience with social media platforms',
                    'Creative content creation skills',
                    'Understanding of health communication',
                    'Consistent online presence',
                    'Knowledge of Ghana social media landscape'
                ],
                'commitment_level': 'low',
                'location': 'remote',
                'training_provided': 'Social media strategy training, content creation workshops, and brand guidelines.',
                'skills_needed': ['Social Media Marketing', 'Content Creation', 'Digital Communication', 'Brand Management'],
                'category': 'communications'
            },
            {
                'title': 'Research Assistant Volunteer',
                'description': 'Support research projects on cancer care in Ghana. Assist with data collection, literature reviews, and research administration.',
                'requirements': [
                    'University degree or current student',
                    'Research experience or strong academic background',
                    'Attention to detail and analytical skills',
                    'Proficiency in Microsoft Office or Google Workspace',
                    'Interest in public health research'
                ],
                'commitment_level': 'medium',
                'location': 'accra',
                'training_provided': 'Research methodology training, data collection protocols, and ethics training.',
                'skills_needed': ['Research Methods', 'Data Analysis', 'Academic Writing', 'Literature Review'],
                'category': 'research'
            },
            {
                'title': 'Transportation Support Volunteer',
                'description': 'Provide transportation assistance to cancer patients for medical appointments and treatment sessions. Help reduce barriers to care access.',
                'requirements': [
                    'Valid Ghana driving license',
                    'Own reliable vehicle with insurance',
                    'Clean driving record',
                    'Flexible schedule during weekdays',
                    'Compassionate and reliable personality'
                ],
                'commitment_level': 'medium',
                'location': 'accra',
                'training_provided': 'Patient transport protocols, safety training, and emergency procedures.',
                'skills_needed': ['Safe Driving', 'Patient Care', 'Time Management', 'Emergency Response'],
                'category': 'transportation'
            },
            {
                'title': 'Fundraising Support Volunteer',
                'description': 'Assist with fundraising activities including grant writing, donor outreach, and fundraising event support. Help secure resources for programs.',
                'requirements': [
                    'Experience in fundraising or sales',
                    'Strong written and verbal communication',
                    'Networking and relationship building skills',
                    'Understanding of nonprofit fundraising',
                    'Professional presentation skills'
                ],
                'commitment_level': 'medium',
                'location': 'accra',
                'training_provided': 'Fundraising strategy training, grant writing workshops, and donor relations training.',
                'skills_needed': ['Grant Writing', 'Donor Relations', 'Fundraising Strategy', 'Networking'],
                'category': 'fundraising'
            },
            {
                'title': 'Youth Outreach Volunteer',
                'description': 'Engage with young people in schools and communities to promote cancer awareness and healthy lifestyle choices. Focus on prevention education.',
                'requirements': [
                    'Experience working with youth',
                    'Energetic and engaging personality',
                    'Knowledge of youth culture in Ghana',
                    'Ability to create age-appropriate content',
                    'Commitment to youth development'
                ],
                'commitment_level': 'medium',
                'location': 'multiple',
                'training_provided': 'Youth engagement training, health education curriculum, and presentation skills development.',
                'skills_needed': ['Youth Engagement', 'Health Education', 'Presentation Skills', 'Program Development'],
                'category': 'youth_outreach'
            }
        ]

        created_count = 0
        for opportunity_data in volunteer_opportunities:
            opportunity, created = VolunteerOpportunity.objects.get_or_create(
                title=opportunity_data['title'],
                defaults=opportunity_data
            )
            if created:
                created_count += 1
                self.stdout.write(
                    self.style.SUCCESS(f'Created opportunity: {opportunity.title}')
                )
            else:
                self.stdout.write(
                    self.style.WARNING(f'Opportunity already exists: {opportunity.title}')
                )

        self.stdout.write(
            self.style.SUCCESS(f'Successfully created {created_count} volunteer opportunities')
        )