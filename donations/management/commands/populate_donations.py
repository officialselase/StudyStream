from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from django.utils import timezone
from datetime import datetime, timedelta
from decimal import Decimal
import random

from donations.models import (
    Donation, DonationSubscription, DonationCampaign, 
    DonorProfile, DonationImpactReport
)

User = get_user_model()


class Command(BaseCommand):
    help = 'Populate the database with sample donation data'

    def add_arguments(self, parser):
        parser.add_argument(
            '--clear',
            action='store_true',
            help='Clear existing donation data before populating',
        )

    def handle(self, *args, **options):
        if options['clear']:
            self.stdout.write('Clearing existing donation data...')
            Donation.objects.all().delete()
            DonationSubscription.objects.all().delete()
            DonationCampaign.objects.all().delete()
            DonorProfile.objects.all().delete()
            DonationImpactReport.objects.all().delete()

        self.stdout.write('Creating donation campaigns...')
        self.create_campaigns()

        self.stdout.write('Creating sample donations...')
        self.create_donations()

        self.stdout.write('Creating sample subscriptions...')
        self.create_subscriptions()

        self.stdout.write('Creating impact reports...')
        self.create_impact_reports()

        self.stdout.write(
            self.style.SUCCESS('Successfully populated donation data!')
        )

    def create_campaigns(self):
        campaigns = [
            {
                'name': 'Emergency Patient Support Fund',
                'description': 'Providing immediate financial assistance to cancer patients in crisis.',
                'goal_amount': Decimal('50000.00'),
                'start_date': timezone.now() - timedelta(days=30),
                'end_date': timezone.now() + timedelta(days=60),
            },
            {
                'name': 'Educational Resources Initiative',
                'description': 'Creating and distributing cancer education materials across Ghana.',
                'goal_amount': Decimal('25000.00'),
                'start_date': timezone.now() - timedelta(days=60),
                'end_date': timezone.now() + timedelta(days=30),
            },
            {
                'name': 'Transportation Assistance Program',
                'description': 'Helping patients get to their treatment appointments.',
                'goal_amount': Decimal('75000.00'),
                'start_date': timezone.now() - timedelta(days=90),
                'end_date': None,  # Ongoing campaign
            }
        ]

        for campaign_data in campaigns:
            campaign, created = DonationCampaign.objects.get_or_create(
                name=campaign_data['name'],
                defaults=campaign_data
            )
            if created:
                self.stdout.write(f'Created campaign: {campaign.name}')

    def create_donations(self):
        campaigns = list(DonationCampaign.objects.all())
        users = list(User.objects.all())
        
        # Sample donor names for anonymous donations
        sample_donors = [
            ('Akosua', 'Mensah', 'akosua.mensah@email.com'),
            ('Kwame', 'Osei', 'kwame.osei@email.com'),
            ('Esi', 'Asante', 'esi.asante@email.com'),
            ('Kofi', 'Adjei', 'kofi.adjei@email.com'),
            ('Ama', 'Boateng', 'ama.boateng@email.com'),
        ]

        donation_amounts = [25, 50, 100, 250, 500, 1000, 2500]
        payment_methods = ['card', 'mobile-money', 'bank-transfer']
        
        # Create 50 sample donations
        for i in range(50):
            # Randomly choose between registered user and anonymous donor
            if users and random.choice([True, False]):
                donor = random.choice(users)
                donor_first_name = ''
                donor_last_name = ''
                donor_email = ''
                is_anonymous = False
            else:
                donor = None
                first_name, last_name, email = random.choice(sample_donors)
                donor_first_name = first_name
                donor_last_name = last_name
                donor_email = email
                is_anonymous = random.choice([True, False])

            donation = Donation.objects.create(
                donor=donor,
                amount=Decimal(str(random.choice(donation_amounts))),
                donation_type='one-time',
                payment_method=random.choice(payment_methods),
                status='completed',
                donor_first_name=donor_first_name,
                donor_last_name=donor_last_name,
                donor_email=donor_email,
                is_anonymous=is_anonymous,
                send_updates=random.choice([True, False]),
                campaign=random.choice(campaigns) if random.choice([True, False]) else None,
                created_at=timezone.now() - timedelta(days=random.randint(1, 365))
            )

        self.stdout.write(f'Created {Donation.objects.count()} donations')

    def create_subscriptions(self):
        campaigns = list(DonationCampaign.objects.all())
        users = list(User.objects.all())
        
        # Sample donor names for anonymous subscriptions
        sample_donors = [
            ('Grace', 'Nkrumah', 'grace.nkrumah@email.com'),
            ('Samuel', 'Appiah', 'samuel.appiah@email.com'),
            ('Abena', 'Owusu', 'abena.owusu@email.com'),
            ('Joseph', 'Danso', 'joseph.danso@email.com'),
        ]

        subscription_amounts = [10, 25, 50, 100, 250, 500]
        frequencies = ['monthly', 'quarterly', 'annually']
        payment_methods = ['card', 'mobile-money', 'bank-transfer']
        statuses = ['active', 'active', 'active', 'paused']  # Weighted towards active
        
        # Create 20 sample subscriptions
        for i in range(20):
            # Randomly choose between registered user and anonymous donor
            if users and random.choice([True, False]):
                donor = random.choice(users)
                donor_first_name = ''
                donor_last_name = ''
                donor_email = ''
                is_anonymous = False
            else:
                donor = None
                first_name, last_name, email = random.choice(sample_donors)
                donor_first_name = first_name
                donor_last_name = last_name
                donor_email = email
                is_anonymous = random.choice([True, False])

            frequency = random.choice(frequencies)
            start_date = timezone.now() - timedelta(days=random.randint(30, 365))
            
            # Calculate next payment date based on frequency
            if frequency == 'monthly':
                next_payment = start_date + timedelta(days=30)
            elif frequency == 'quarterly':
                next_payment = start_date + timedelta(days=90)
            else:  # annually
                next_payment = start_date + timedelta(days=365)

            subscription = DonationSubscription.objects.create(
                donor=donor,
                amount=Decimal(str(random.choice(subscription_amounts))),
                frequency=frequency,
                status=random.choice(statuses),
                donor_first_name=donor_first_name,
                donor_last_name=donor_last_name,
                donor_email=donor_email,
                is_anonymous=is_anonymous,
                payment_method=random.choice(payment_methods),
                send_updates=random.choice([True, False]),
                start_date=start_date,
                next_payment_date=next_payment,
                last_payment_date=start_date,
                campaign=random.choice(campaigns) if random.choice([True, False]) else None,
            )

            # Create some donations for this subscription
            num_donations = random.randint(1, 12)  # Up to 12 months of donations
            for j in range(num_donations):
                donation_date = start_date + timedelta(days=j * 30)  # Monthly donations
                if donation_date <= timezone.now():
                    Donation.objects.create(
                        donor=donor,
                        amount=subscription.amount,
                        donation_type='monthly',
                        payment_method=subscription.payment_method,
                        status='completed',
                        donor_first_name=donor_first_name,
                        donor_last_name=donor_last_name,
                        donor_email=donor_email,
                        is_anonymous=is_anonymous,
                        send_updates=subscription.send_updates,
                        subscription=subscription,
                        campaign=subscription.campaign,
                        created_at=donation_date
                    )

        self.stdout.write(f'Created {DonationSubscription.objects.count()} subscriptions')

    def create_impact_reports(self):
        # Create quarterly impact reports
        reports = [
            {
                'title': 'Q3 2024 Impact Report',
                'description': 'Our impact in the third quarter of 2024',
                'report_period_start': datetime(2024, 7, 1).date(),
                'report_period_end': datetime(2024, 9, 30).date(),
                'patients_supported': 450,
                'resources_distributed': 1200,
                'counseling_sessions': 180,
                'transportation_assistance': 320,
                'total_donations_received': Decimal('125000.00'),
                'total_expenses': Decimal('118000.00'),
                'report_content': '''
                <h2>Q3 2024 Highlights</h2>
                <p>This quarter, we reached new milestones in supporting cancer patients across Ghana.</p>
                <ul>
                <li>Launched new educational materials in local languages</li>
                <li>Expanded transportation assistance to 5 new regions</li>
                <li>Provided emergency financial support to 85 families</li>
                </ul>
                ''',
                'is_published': True
            },
            {
                'title': 'Q2 2024 Impact Report',
                'description': 'Our impact in the second quarter of 2024',
                'report_period_start': datetime(2024, 4, 1).date(),
                'report_period_end': datetime(2024, 6, 30).date(),
                'patients_supported': 380,
                'resources_distributed': 950,
                'counseling_sessions': 145,
                'transportation_assistance': 280,
                'total_donations_received': Decimal('98000.00'),
                'total_expenses': Decimal('92000.00'),
                'report_content': '''
                <h2>Q2 2024 Highlights</h2>
                <p>Continued growth in our support programs during the second quarter.</p>
                <ul>
                <li>Opened new support center in Kumasi</li>
                <li>Trained 25 new volunteer counselors</li>
                <li>Distributed 500 care packages to families</li>
                </ul>
                ''',
                'is_published': True
            }
        ]

        for report_data in reports:
            report, created = DonationImpactReport.objects.get_or_create(
                title=report_data['title'],
                defaults=report_data
            )
            if created:
                self.stdout.write(f'Created impact report: {report.title}')

        self.stdout.write(f'Created {DonationImpactReport.objects.count()} impact reports')