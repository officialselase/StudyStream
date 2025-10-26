from django.db import models
from django.contrib.auth import get_user_model
from django.core.validators import MinValueValidator, MaxValueValidator
from decimal import Decimal
import uuid

User = get_user_model()

class DonationCampaign(models.Model):
    """Model for donation campaigns and fundraising goals"""
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    name = models.CharField(max_length=200)
    description = models.TextField()
    goal_amount = models.DecimalField(max_digits=10, decimal_places=2, validators=[MinValueValidator(Decimal('0.01'))])
    current_amount = models.DecimalField(max_digits=10, decimal_places=2, default=Decimal('0.00'))
    start_date = models.DateTimeField()
    end_date = models.DateTimeField(null=True, blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.name

    @property
    def progress_percentage(self):
        if self.goal_amount > 0:
            return min((self.current_amount / self.goal_amount) * 100, 100)
        return 0


class Donation(models.Model):
    """Model for individual donations"""
    DONATION_TYPE_CHOICES = [
        ('one-time', 'One-time'),
        ('monthly', 'Monthly'),
    ]
    
    PAYMENT_METHOD_CHOICES = [
        ('card', 'Credit/Debit Card'),
        ('mobile-money', 'Mobile Money'),
        ('bank-transfer', 'Bank Transfer'),
        ('stock', 'Stock/Securities'),
        ('planned-giving', 'Planned Giving'),
        ('corporate', 'Corporate Partnership'),
    ]
    
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('completed', 'Completed'),
        ('failed', 'Failed'),
        ('cancelled', 'Cancelled'),
        ('refunded', 'Refunded'),
    ]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    donor = models.ForeignKey(User, on_delete=models.CASCADE, related_name='donations', null=True, blank=True)
    amount = models.DecimalField(max_digits=10, decimal_places=2, validators=[MinValueValidator(Decimal('1.00'))])
    donation_type = models.CharField(max_length=20, choices=DONATION_TYPE_CHOICES, default='one-time')
    payment_method = models.CharField(max_length=20, choices=PAYMENT_METHOD_CHOICES)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    
    # Donor information (for anonymous donations)
    donor_first_name = models.CharField(max_length=100, blank=True)
    donor_last_name = models.CharField(max_length=100, blank=True)
    donor_email = models.EmailField(blank=True)
    donor_phone = models.CharField(max_length=20, blank=True)
    is_anonymous = models.BooleanField(default=False)
    
    # Dedication information
    dedication_type = models.CharField(max_length=20, choices=[
        ('none', 'None'),
        ('honor', 'In Honor Of'),
        ('memory', 'In Memory Of'),
    ], default='none')
    dedication_name = models.CharField(max_length=200, blank=True)
    dedication_message = models.TextField(blank=True)
    
    # Communication preferences
    send_updates = models.BooleanField(default=True)
    
    # Payment processing
    payment_processor_id = models.CharField(max_length=200, blank=True)  # Stripe/PayPal transaction ID
    payment_processor_fee = models.DecimalField(max_digits=10, decimal_places=2, default=Decimal('0.00'))
    
    # Campaign association
    campaign = models.ForeignKey(DonationCampaign, on_delete=models.SET_NULL, null=True, blank=True, related_name='donations')
    
    # Subscription reference (for monthly donations)
    subscription = models.ForeignKey('DonationSubscription', on_delete=models.CASCADE, null=True, blank=True, related_name='donations')
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['donor', 'status']),
            models.Index(fields=['donation_type', 'status']),
            models.Index(fields=['created_at']),
        ]

    def __str__(self):
        donor_name = f"{self.donor_first_name} {self.donor_last_name}".strip() if self.is_anonymous else str(self.donor)
        return f"GH₵{self.amount} - {donor_name or 'Anonymous'}"

    @property
    def net_amount(self):
        """Amount after payment processor fees"""
        return self.amount - self.payment_processor_fee

    @property
    def donor_display_name(self):
        """Display name for the donor"""
        if self.is_anonymous:
            return "Anonymous"
        if self.donor:
            return self.donor.get_full_name() or self.donor.username
        return f"{self.donor_first_name} {self.donor_last_name}".strip() or "Anonymous"


class DonationSubscription(models.Model):
    """Model for monthly donation subscriptions"""
    STATUS_CHOICES = [
        ('active', 'Active'),
        ('paused', 'Paused'),
        ('cancelled', 'Cancelled'),
        ('expired', 'Expired'),
    ]
    
    FREQUENCY_CHOICES = [
        ('monthly', 'Monthly'),
        ('quarterly', 'Quarterly'),
        ('annually', 'Annually'),
    ]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    donor = models.ForeignKey(User, on_delete=models.CASCADE, related_name='subscriptions', null=True, blank=True)
    amount = models.DecimalField(max_digits=10, decimal_places=2, validators=[MinValueValidator(Decimal('5.00'))])
    frequency = models.CharField(max_length=20, choices=FREQUENCY_CHOICES, default='monthly')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='active')
    
    # Donor information (for anonymous subscriptions)
    donor_first_name = models.CharField(max_length=100, blank=True)
    donor_last_name = models.CharField(max_length=100, blank=True)
    donor_email = models.EmailField(blank=True)
    donor_phone = models.CharField(max_length=20, blank=True)
    is_anonymous = models.BooleanField(default=False)
    
    # Payment information
    payment_method = models.CharField(max_length=20, choices=Donation.PAYMENT_METHOD_CHOICES)
    payment_processor_subscription_id = models.CharField(max_length=200, blank=True)  # Stripe subscription ID
    
    # Dedication information
    dedication_type = models.CharField(max_length=20, choices=Donation.dedication_type.field.choices, default='none')
    dedication_name = models.CharField(max_length=200, blank=True)
    dedication_message = models.TextField(blank=True)
    
    # Communication preferences
    send_updates = models.BooleanField(default=True)
    
    # Subscription management
    start_date = models.DateTimeField(auto_now_add=True)
    next_payment_date = models.DateTimeField()
    last_payment_date = models.DateTimeField(null=True, blank=True)
    end_date = models.DateTimeField(null=True, blank=True)
    
    # Campaign association
    campaign = models.ForeignKey(DonationCampaign, on_delete=models.SET_NULL, null=True, blank=True, related_name='subscriptions')
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['donor', 'status']),
            models.Index(fields=['status', 'next_payment_date']),
            models.Index(fields=['created_at']),
        ]

    def __str__(self):
        donor_name = f"{self.donor_first_name} {self.donor_last_name}".strip() if self.is_anonymous else str(self.donor)
        return f"GH₵{self.amount}/{self.frequency} - {donor_name or 'Anonymous'}"

    @property
    def donor_display_name(self):
        """Display name for the donor"""
        if self.is_anonymous:
            return "Anonymous"
        if self.donor:
            return self.donor.get_full_name() or self.donor.username
        return f"{self.donor_first_name} {self.donor_last_name}".strip() or "Anonymous"

    @property
    def total_donated(self):
        """Total amount donated through this subscription"""
        return self.donations.filter(status='completed').aggregate(
            total=models.Sum('amount')
        )['total'] or Decimal('0.00')

    @property
    def annual_amount(self):
        """Annual donation amount based on frequency"""
        if self.frequency == 'monthly':
            return self.amount * 12
        elif self.frequency == 'quarterly':
            return self.amount * 4
        else:  # annually
            return self.amount


class DonorProfile(models.Model):
    """Extended donor profile for tracking preferences and history"""
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='donor_profile')
    
    # Donor preferences
    preferred_payment_method = models.CharField(max_length=20, choices=Donation.PAYMENT_METHOD_CHOICES, blank=True)
    communication_preferences = models.JSONField(default=dict)  # Email, SMS, etc.
    
    # Recognition preferences
    recognition_level = models.CharField(max_length=50, choices=[
        ('anonymous', 'Anonymous'),
        ('first_name_only', 'First Name Only'),
        ('full_name', 'Full Name'),
        ('full_name_with_amount', 'Full Name with Amount'),
    ], default='first_name_only')
    
    # Donation history summary
    total_donated = models.DecimalField(max_digits=12, decimal_places=2, default=Decimal('0.00'))
    first_donation_date = models.DateTimeField(null=True, blank=True)
    last_donation_date = models.DateTimeField(null=True, blank=True)
    donation_count = models.PositiveIntegerField(default=0)
    
    # Engagement tracking
    impact_reports_sent = models.PositiveIntegerField(default=0)
    last_impact_report_sent = models.DateTimeField(null=True, blank=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Donor Profile - {self.user.username}"

    @property
    def recognition_tier(self):
        """Determine donor recognition tier based on total donated"""
        if self.total_donated >= 1000:
            return 'Guardian'
        elif self.total_donated >= 500:
            return 'Champion'
        elif self.total_donated >= 100:
            return 'Advocate'
        elif self.total_donated >= 25:
            return 'Supporter'
        else:
            return 'Friend'


class DonationImpactReport(models.Model):
    """Model for tracking and reporting donation impact"""
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    title = models.CharField(max_length=200)
    description = models.TextField()
    report_period_start = models.DateField()
    report_period_end = models.DateField()
    
    # Impact metrics
    patients_supported = models.PositiveIntegerField(default=0)
    resources_distributed = models.PositiveIntegerField(default=0)
    counseling_sessions = models.PositiveIntegerField(default=0)
    transportation_assistance = models.PositiveIntegerField(default=0)
    
    # Financial summary
    total_donations_received = models.DecimalField(max_digits=12, decimal_places=2, default=Decimal('0.00'))
    total_expenses = models.DecimalField(max_digits=12, decimal_places=2, default=Decimal('0.00'))
    
    # Report content
    report_content = models.TextField()  # Rich text content
    report_file = models.FileField(upload_to='impact_reports/', blank=True)
    
    is_published = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-report_period_end']

    def __str__(self):
        return f"{self.title} ({self.report_period_start} - {self.report_period_end})"


class StockDonation(models.Model):
    """Model for stock and securities donations"""
    STOCK_TYPE_CHOICES = [
        ('stock', 'Common Stock'),
        ('bond', 'Bond'),
        ('mutual_fund', 'Mutual Fund'),
        ('etf', 'Exchange-Traded Fund'),
        ('other', 'Other Securities'),
    ]
    
    STATUS_CHOICES = [
        ('inquiry', 'Initial Inquiry'),
        ('processing', 'Transfer in Progress'),
        ('received', 'Securities Received'),
        ('sold', 'Securities Sold'),
        ('completed', 'Donation Completed'),
        ('cancelled', 'Cancelled'),
    ]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    donor = models.ForeignKey(User, on_delete=models.CASCADE, related_name='stock_donations', null=True, blank=True)
    
    # Donor information (for anonymous donations)
    donor_first_name = models.CharField(max_length=100, blank=True)
    donor_last_name = models.CharField(max_length=100, blank=True)
    donor_email = models.EmailField(blank=True)
    donor_phone = models.CharField(max_length=20, blank=True)
    is_anonymous = models.BooleanField(default=False)
    
    # Stock information
    stock_symbol = models.CharField(max_length=10, help_text="Stock ticker symbol")
    stock_name = models.CharField(max_length=200, help_text="Company or fund name")
    stock_type = models.CharField(max_length=20, choices=STOCK_TYPE_CHOICES, default='stock')
    number_of_shares = models.DecimalField(max_digits=15, decimal_places=4)
    estimated_value = models.DecimalField(max_digits=12, decimal_places=2, help_text="Estimated value at time of donation")
    
    # Broker information
    broker_name = models.CharField(max_length=200, blank=True)
    broker_contact = models.CharField(max_length=200, blank=True)
    account_number = models.CharField(max_length=100, blank=True)
    
    # Processing information
    transfer_date = models.DateField(null=True, blank=True)
    received_date = models.DateField(null=True, blank=True)
    sale_date = models.DateField(null=True, blank=True)
    final_value = models.DecimalField(max_digits=12, decimal_places=2, null=True, blank=True)
    
    # Status and notes
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='inquiry')
    notes = models.TextField(blank=True)
    
    # Dedication information
    dedication_type = models.CharField(max_length=20, choices=Donation.dedication_type.field.choices, default='none')
    dedication_name = models.CharField(max_length=200, blank=True)
    dedication_message = models.TextField(blank=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        donor_name = f"{self.donor_first_name} {self.donor_last_name}".strip() if self.is_anonymous else str(self.donor)
        return f"{self.stock_symbol} - {self.number_of_shares} shares - {donor_name or 'Anonymous'}"

    @property
    def donor_display_name(self):
        """Display name for the donor"""
        if self.is_anonymous:
            return "Anonymous"
        if self.donor:
            return self.donor.get_full_name() or self.donor.username
        return f"{self.donor_first_name} {self.donor_last_name}".strip() or "Anonymous"


class PlannedGift(models.Model):
    """Model for planned gifts and bequests"""
    GIFT_TYPE_CHOICES = [
        ('bequest', 'Bequest in Will'),
        ('trust', 'Charitable Trust'),
        ('annuity', 'Charitable Gift Annuity'),
        ('life_insurance', 'Life Insurance'),
        ('retirement_plan', 'Retirement Plan'),
        ('other', 'Other Planned Gift'),
    ]
    
    STATUS_CHOICES = [
        ('inquiry', 'Initial Inquiry'),
        ('documented', 'Gift Documented'),
        ('pending', 'Pending Execution'),
        ('received', 'Gift Received'),
        ('completed', 'Completed'),
    ]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    donor = models.ForeignKey(User, on_delete=models.CASCADE, related_name='planned_gifts', null=True, blank=True)
    
    # Donor information
    donor_first_name = models.CharField(max_length=100, blank=True)
    donor_last_name = models.CharField(max_length=100, blank=True)
    donor_email = models.EmailField(blank=True)
    donor_phone = models.CharField(max_length=20, blank=True)
    is_anonymous = models.BooleanField(default=False)
    
    # Gift information
    gift_type = models.CharField(max_length=20, choices=GIFT_TYPE_CHOICES)
    estimated_value = models.DecimalField(max_digits=12, decimal_places=2, null=True, blank=True)
    percentage_of_estate = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True, help_text="Percentage of estate (if applicable)")
    
    # Legal information
    attorney_name = models.CharField(max_length=200, blank=True)
    attorney_contact = models.CharField(max_length=200, blank=True)
    document_date = models.DateField(null=True, blank=True, help_text="Date gift was documented in legal documents")
    
    # Status and notes
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='inquiry')
    notes = models.TextField(blank=True)
    confidential_notes = models.TextField(blank=True, help_text="Internal notes - not visible to donor")
    
    # Recognition preferences
    recognition_preference = models.CharField(max_length=50, choices=[
        ('anonymous', 'Anonymous'),
        ('name_only', 'Name Only'),
        ('full_recognition', 'Full Recognition'),
    ], default='name_only')
    
    # Dedication information
    dedication_type = models.CharField(max_length=20, choices=Donation.dedication_type.field.choices, default='none')
    dedication_name = models.CharField(max_length=200, blank=True)
    dedication_message = models.TextField(blank=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        donor_name = f"{self.donor_first_name} {self.donor_last_name}".strip() if self.is_anonymous else str(self.donor)
        return f"{self.get_gift_type_display()} - {donor_name or 'Anonymous'}"

    @property
    def donor_display_name(self):
        """Display name for the donor"""
        if self.is_anonymous:
            return "Anonymous"
        if self.donor:
            return self.donor.get_full_name() or self.donor.username
        return f"{self.donor_first_name} {self.donor_last_name}".strip() or "Anonymous"


class CorporatePartnership(models.Model):
    """Model for corporate partnerships and sponsorships"""
    PARTNERSHIP_TYPE_CHOICES = [
        ('sponsorship', 'Event/Program Sponsorship'),
        ('employee_giving', 'Employee Giving Program'),
        ('matching_gifts', 'Matching Gift Program'),
        ('cause_marketing', 'Cause Marketing Partnership'),
        ('pro_bono', 'Pro Bono Services'),
        ('other', 'Other Partnership'),
    ]
    
    STATUS_CHOICES = [
        ('inquiry', 'Initial Inquiry'),
        ('proposal', 'Proposal Submitted'),
        ('negotiation', 'Under Negotiation'),
        ('active', 'Active Partnership'),
        ('completed', 'Completed'),
        ('declined', 'Declined'),
    ]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    
    # Company information
    company_name = models.CharField(max_length=200)
    company_website = models.URLField(blank=True)
    company_size = models.CharField(max_length=50, choices=[
        ('small', 'Small (1-50 employees)'),
        ('medium', 'Medium (51-500 employees)'),
        ('large', 'Large (500+ employees)'),
    ], blank=True)
    
    # Contact information
    primary_contact_name = models.CharField(max_length=200)
    primary_contact_title = models.CharField(max_length=200, blank=True)
    primary_contact_email = models.EmailField()
    primary_contact_phone = models.CharField(max_length=20, blank=True)
    
    # Partnership details
    partnership_type = models.CharField(max_length=20, choices=PARTNERSHIP_TYPE_CHOICES)
    annual_commitment = models.DecimalField(max_digits=12, decimal_places=2, null=True, blank=True)
    partnership_duration = models.PositiveIntegerField(help_text="Duration in months", null=True, blank=True)
    start_date = models.DateField(null=True, blank=True)
    end_date = models.DateField(null=True, blank=True)
    
    # Benefits and recognition
    recognition_level = models.CharField(max_length=50, choices=[
        ('bronze', 'Bronze Partner'),
        ('silver', 'Silver Partner'),
        ('gold', 'Gold Partner'),
        ('platinum', 'Platinum Partner'),
        ('custom', 'Custom Recognition'),
    ], blank=True)
    
    benefits_provided = models.TextField(blank=True, help_text="Benefits provided to the partner")
    
    # Status and notes
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='inquiry')
    notes = models.TextField(blank=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.company_name} - {self.get_partnership_type_display()}"


class GivingInquiry(models.Model):
    """Model for general giving inquiries and contact form submissions"""
    INQUIRY_TYPE_CHOICES = [
        ('stock', 'Stock & Securities Gifts'),
        ('planned', 'Planned Giving & Bequests'),
        ('corporate', 'Corporate Partnerships'),
        ('memorial', 'Memorial & Tribute Gifts'),
        ('workplace', 'Workplace Giving'),
        ('fundraising', 'Peer-to-Peer Fundraising'),
        ('general', 'General Inquiry'),
    ]
    
    STATUS_CHOICES = [
        ('new', 'New Inquiry'),
        ('contacted', 'Initial Contact Made'),
        ('in_progress', 'In Progress'),
        ('completed', 'Completed'),
        ('closed', 'Closed'),
    ]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    
    # Contact information
    name = models.CharField(max_length=200)
    email = models.EmailField()
    phone = models.CharField(max_length=20, blank=True)
    
    # Inquiry details
    inquiry_type = models.CharField(max_length=20, choices=INQUIRY_TYPE_CHOICES)
    message = models.TextField()
    
    # Follow-up information
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='new')
    assigned_to = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name='assigned_inquiries')
    follow_up_date = models.DateField(null=True, blank=True)
    notes = models.TextField(blank=True, help_text="Internal notes for follow-up")
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name_plural = "Giving inquiries"

    def __str__(self):
        return f"{self.name} - {self.get_inquiry_type_display()}"