from django.db import models
from django.contrib.auth import get_user_model
from django.core.validators import RegexValidator
from django.utils import timezone

User = get_user_model()

class VolunteerOpportunity(models.Model):
    """Model for volunteer opportunities"""
    COMMITMENT_CHOICES = [
        ('low', '2-4 hours per week'),
        ('medium', '4-8 hours per week'),
        ('high', '8+ hours per week'),
        ('flexible', 'Flexible schedule'),
        ('event_based', 'Event-based'),
    ]
    
    LOCATION_CHOICES = [
        ('remote', 'Remote'),
        ('accra', 'Accra'),
        ('kumasi', 'Kumasi'),
        ('tamale', 'Tamale'),
        ('multiple', 'Multiple locations'),
        ('virtual', 'Virtual & In-person'),
    ]
    
    title = models.CharField(max_length=200)
    description = models.TextField()
    requirements = models.JSONField(default=list, help_text="List of requirements")
    commitment_level = models.CharField(max_length=20, choices=COMMITMENT_CHOICES)
    location = models.CharField(max_length=20, choices=LOCATION_CHOICES)
    training_provided = models.TextField(blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    # Skills and categories
    skills_needed = models.JSONField(default=list, help_text="List of skills needed")
    category = models.CharField(max_length=100, default='general')
    
    def __str__(self):
        return self.title
    
    class Meta:
        ordering = ['-created_at']

class VolunteerApplication(models.Model):
    """Model for volunteer applications"""
    STATUS_CHOICES = [
        ('pending', 'Pending Review'),
        ('under_review', 'Under Review'),
        ('approved', 'Approved'),
        ('rejected', 'Rejected'),
        ('withdrawn', 'Withdrawn'),
    ]
    
    EXPERIENCE_CHOICES = [
        ('none', 'No prior experience'),
        ('some', 'Some experience'),
        ('experienced', 'Experienced'),
        ('expert', 'Expert level'),
    ]
    
    AVAILABILITY_CHOICES = [
        ('weekdays', 'Weekdays only'),
        ('weekends', 'Weekends only'),
        ('flexible', 'Flexible schedule'),
        ('evenings', 'Evenings only'),
    ]
    
    # Basic Information
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='volunteer_applications')
    opportunity = models.ForeignKey(VolunteerOpportunity, on_delete=models.CASCADE, related_name='applications')
    
    # Personal Details
    full_name = models.CharField(max_length=200)
    email = models.EmailField()
    phone_regex = RegexValidator(regex=r'^\+?1?\d{9,15}$', message="Phone number must be entered in the format: '+999999999'. Up to 15 digits allowed.")
    phone = models.CharField(validators=[phone_regex], max_length=17)
    
    # Location and Availability
    city = models.CharField(max_length=100)
    region = models.CharField(max_length=100)
    availability = models.CharField(max_length=20, choices=AVAILABILITY_CHOICES)
    
    # Experience and Motivation
    relevant_experience = models.CharField(max_length=20, choices=EXPERIENCE_CHOICES)
    experience_details = models.TextField(blank=True, help_text="Describe your relevant experience")
    motivation = models.TextField(help_text="Why do you want to volunteer with us?")
    skills = models.JSONField(default=list, help_text="List of relevant skills")
    
    # Background and References
    education_background = models.TextField(blank=True)
    employment_status = models.CharField(max_length=200, blank=True)
    languages_spoken = models.JSONField(default=list, help_text="Languages you can speak")
    
    # Emergency Contact
    emergency_contact_name = models.CharField(max_length=200)
    emergency_contact_phone = models.CharField(validators=[phone_regex], max_length=17)
    emergency_contact_relationship = models.CharField(max_length=100)
    
    # Application Status
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    applied_at = models.DateTimeField(auto_now_add=True)
    reviewed_at = models.DateTimeField(null=True, blank=True)
    reviewed_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name='reviewed_applications')
    
    # Additional Information
    additional_comments = models.TextField(blank=True)
    background_check_completed = models.BooleanField(default=False)
    orientation_completed = models.BooleanField(default=False)
    
    def __str__(self):
        return f"{self.full_name} - {self.opportunity.title}"
    
    def save(self, *args, **kwargs):
        if self.status in ['approved', 'rejected'] and not self.reviewed_at:
            self.reviewed_at = timezone.now()
        super().save(*args, **kwargs)
    
    class Meta:
        ordering = ['-applied_at']
        unique_together = ['user', 'opportunity']

class VolunteerProfile(models.Model):
    """Extended profile for active volunteers"""
    STATUS_CHOICES = [
        ('active', 'Active'),
        ('inactive', 'Inactive'),
        ('on_hold', 'On Hold'),
        ('completed', 'Completed Service'),
    ]
    
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='volunteer_profile')
    volunteer_id = models.CharField(max_length=20, unique=True)
    
    # Service Information
    start_date = models.DateField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='active')
    total_hours = models.PositiveIntegerField(default=0)
    opportunities = models.ManyToManyField(VolunteerOpportunity, through='VolunteerAssignment')
    
    # Training and Certifications
    training_completed = models.JSONField(default=list, help_text="List of completed training programs")
    certifications = models.JSONField(default=list, help_text="List of certifications")
    
    # Performance and Recognition
    performance_rating = models.DecimalField(max_digits=3, decimal_places=2, null=True, blank=True)
    recognition_awards = models.JSONField(default=list, help_text="List of awards and recognition")
    
    # Contact Preferences
    preferred_communication = models.CharField(max_length=20, choices=[
        ('email', 'Email'),
        ('phone', 'Phone'),
        ('sms', 'SMS'),
        ('whatsapp', 'WhatsApp'),
    ], default='email')
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return f"Volunteer: {self.user.get_full_name() or self.user.username}"
    
    def save(self, *args, **kwargs):
        if not self.volunteer_id:
            # Generate unique volunteer ID
            import uuid
            self.volunteer_id = f"VOL{str(uuid.uuid4())[:8].upper()}"
        super().save(*args, **kwargs)
    
    class Meta:
        ordering = ['-start_date']

class VolunteerAssignment(models.Model):
    """Through model for volunteer assignments to opportunities"""
    volunteer = models.ForeignKey(VolunteerProfile, on_delete=models.CASCADE)
    opportunity = models.ForeignKey(VolunteerOpportunity, on_delete=models.CASCADE)
    assigned_at = models.DateTimeField(auto_now_add=True)
    is_active = models.BooleanField(default=True)
    hours_logged = models.PositiveIntegerField(default=0)
    
    class Meta:
        unique_together = ['volunteer', 'opportunity']

class VolunteerHours(models.Model):
    """Model to track volunteer hours"""
    volunteer = models.ForeignKey(VolunteerProfile, on_delete=models.CASCADE, related_name='hour_logs')
    opportunity = models.ForeignKey(VolunteerOpportunity, on_delete=models.CASCADE)
    date = models.DateField()
    hours = models.DecimalField(max_digits=4, decimal_places=2)
    description = models.TextField()
    verified_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True)
    verified_at = models.DateTimeField(null=True, blank=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"{self.volunteer.user.get_full_name()} - {self.hours} hours on {self.date}"
    
    class Meta:
        ordering = ['-date']