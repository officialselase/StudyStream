from django.db import models
from django.contrib.auth.models import User
from django.core.validators import MinLengthValidator, EmailValidator


class ResearchStudy(models.Model):
    """Model for research studies available for participation"""
    
    STATUS_CHOICES = [
        ('recruiting', 'Recruiting Participants'),
        ('active', 'Active Study'),
        ('completed', 'Completed'),
        ('paused', 'Temporarily Paused'),
    ]
    
    STUDY_TYPE_CHOICES = [
        ('clinical_trial', 'Clinical Trial'),
        ('observational', 'Observational Study'),
        ('survey', 'Survey Research'),
        ('interview', 'Interview Study'),
        ('focus_group', 'Focus Group'),
        ('registry', 'Patient Registry'),
    ]
    
    title = models.CharField(max_length=200)
    description = models.TextField()
    detailed_description = models.TextField(blank=True)
    study_type = models.CharField(max_length=20, choices=STUDY_TYPE_CHOICES)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='recruiting')
    
    # Eligibility criteria
    min_age = models.IntegerField(null=True, blank=True)
    max_age = models.IntegerField(null=True, blank=True)
    cancer_types = models.TextField(help_text="Comma-separated list of applicable cancer types")
    eligibility_criteria = models.TextField()
    exclusion_criteria = models.TextField(blank=True)
    
    # Study details
    duration = models.CharField(max_length=100, help_text="Expected study duration")
    location = models.CharField(max_length=200)
    principal_investigator = models.CharField(max_length=100)
    institution = models.CharField(max_length=200)
    contact_email = models.EmailField()
    contact_phone = models.CharField(max_length=20, blank=True)
    
    # Participation details
    time_commitment = models.CharField(max_length=200)
    compensation = models.CharField(max_length=200, blank=True)
    benefits = models.TextField(blank=True)
    risks = models.TextField(blank=True)
    
    # Administrative
    irb_approval = models.CharField(max_length=100, blank=True, help_text="IRB/Ethics approval number")
    registration_number = models.CharField(max_length=100, blank=True, help_text="Clinical trial registration number")
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-created_at']
        verbose_name = "Research Study"
        verbose_name_plural = "Research Studies"
    
    def __str__(self):
        return self.title


class ResearchParticipant(models.Model):
    """Model for research participation applications"""
    
    STATUS_CHOICES = [
        ('submitted', 'Application Submitted'),
        ('under_review', 'Under Review'),
        ('eligible', 'Eligible - Awaiting Contact'),
        ('contacted', 'Contacted by Research Team'),
        ('enrolled', 'Enrolled in Study'),
        ('not_eligible', 'Not Eligible'),
        ('declined', 'Declined Participation'),
        ('withdrawn', 'Withdrawn from Study'),
    ]
    
    CANCER_STATUS_CHOICES = [
        ('current_patient', 'Current Cancer Patient'),
        ('survivor', 'Cancer Survivor'),
        ('caregiver', 'Caregiver/Family Member'),
        ('at_risk', 'At Risk Individual'),
        ('healthy_volunteer', 'Healthy Volunteer'),
    ]
    
    # Study reference
    study = models.ForeignKey(ResearchStudy, on_delete=models.CASCADE, related_name='participants')
    
    # Personal information
    name = models.CharField(max_length=100, validators=[MinLengthValidator(2)])
    email = models.EmailField(validators=[EmailValidator()])
    phone = models.CharField(max_length=20, blank=True)
    age = models.IntegerField()
    location = models.CharField(max_length=100)
    
    # Cancer-related information
    cancer_status = models.CharField(max_length=20, choices=CANCER_STATUS_CHOICES)
    cancer_type = models.CharField(max_length=100, blank=True)
    diagnosis_date = models.DateField(null=True, blank=True)
    current_treatment = models.CharField(max_length=200, blank=True)
    treatment_history = models.TextField(blank=True)
    
    # Medical information
    medical_conditions = models.TextField(blank=True, help_text="Other medical conditions")
    medications = models.TextField(blank=True, help_text="Current medications")
    
    # Participation details
    motivation = models.TextField(help_text="Why do you want to participate in this research?")
    availability = models.CharField(max_length=200, help_text="Your availability for study participation")
    previous_research = models.TextField(blank=True, help_text="Previous research participation experience")
    
    # Consent and preferences
    consent_to_contact = models.BooleanField(default=True)
    preferred_contact_method = models.CharField(
        max_length=20, 
        choices=[('email', 'Email'), ('phone', 'Phone'), ('either', 'Either')],
        default='email'
    )
    
    # Administrative
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='submitted')
    notes = models.TextField(blank=True, help_text="Internal notes from research team")
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-created_at']
        verbose_name = "Research Participant"
        verbose_name_plural = "Research Participants"
        unique_together = ['study', 'email']  # Prevent duplicate applications
    
    def __str__(self):
        return f"{self.name} - {self.study.title}"


class ResearchInterest(models.Model):
    """Model for general research interest registration"""
    
    INTEREST_AREAS = [
        ('treatment_research', 'Treatment Research'),
        ('prevention_research', 'Prevention Research'),
        ('quality_of_life', 'Quality of Life Studies'),
        ('survivorship', 'Survivorship Research'),
        ('caregiver_support', 'Caregiver Support Research'),
        ('health_disparities', 'Health Disparities Research'),
        ('behavioral_research', 'Behavioral Research'),
        ('epidemiological', 'Epidemiological Studies'),
    ]
    
    name = models.CharField(max_length=100, validators=[MinLengthValidator(2)])
    email = models.EmailField(validators=[EmailValidator()], unique=True)
    phone = models.CharField(max_length=20, blank=True)
    location = models.CharField(max_length=100)
    
    # Research interests
    interest_areas = models.JSONField(default=list, help_text="List of research areas of interest")
    cancer_types_of_interest = models.TextField(blank=True, help_text="Specific cancer types of interest")
    
    # Background
    cancer_experience = models.CharField(
        max_length=20,
        choices=ResearchParticipant.CANCER_STATUS_CHOICES
    )
    research_experience = models.TextField(blank=True, help_text="Previous research participation")
    
    # Preferences
    willing_to_travel = models.BooleanField(default=False)
    max_travel_distance = models.CharField(max_length=50, blank=True)
    preferred_study_types = models.JSONField(default=list, help_text="Preferred types of studies")
    
    # Communication preferences
    newsletter_subscription = models.BooleanField(default=True)
    contact_frequency = models.CharField(
        max_length=20,
        choices=[
            ('immediate', 'Contact me about relevant studies immediately'),
            ('weekly', 'Weekly digest of opportunities'),
            ('monthly', 'Monthly updates only'),
        ],
        default='immediate'
    )
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-created_at']
        verbose_name = "Research Interest"
        verbose_name_plural = "Research Interests"
    
    def __str__(self):
        return f"{self.name} - Research Interest"