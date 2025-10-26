from django.db import models
from django.contrib.auth import get_user_model
from django.core.validators import RegexValidator

User = get_user_model()

class Specialty(models.Model):
    """Medical specialties for healthcare providers"""
    name = models.CharField(max_length=100, unique=True)
    description = models.TextField(blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        verbose_name_plural = "Specialties"
        ordering = ['name']
    
    def __str__(self):
        return self.name

class Region(models.Model):
    """Ghana regions for provider locations"""
    name = models.CharField(max_length=50, unique=True)
    is_active = models.BooleanField(default=True)
    
    class Meta:
        ordering = ['name']
    
    def __str__(self):
        return self.name

class HealthcareProvider(models.Model):
    """Healthcare providers/oncologists directory"""
    PROVIDER_TYPES = [
        ('oncologist', 'Oncologist'),
        ('surgeon', 'Surgical Oncologist'),
        ('radiologist', 'Radiation Oncologist'),
        ('hematologist', 'Hematologist-Oncologist'),
        ('gynecologist', 'Gynecologic Oncologist'),
        ('pediatric', 'Pediatric Oncologist'),
        ('palliative', 'Palliative Care Specialist'),
        ('general', 'General Practitioner'),
    ]
    
    # Basic Information
    first_name = models.CharField(max_length=50)
    last_name = models.CharField(max_length=50)
    title = models.CharField(max_length=20, default='Dr.')
    provider_type = models.CharField(max_length=20, choices=PROVIDER_TYPES)
    specialties = models.ManyToManyField(Specialty, blank=True)
    
    # Contact Information
    phone_validator = RegexValidator(
        regex=r'^\+?233\d{9}$|^\d{10}$',
        message="Phone number must be in format: '+233XXXXXXXXX' or 'XXXXXXXXXX'"
    )
    phone = models.CharField(max_length=15, validators=[phone_validator])
    email = models.EmailField(blank=True)
    website = models.URLField(blank=True)
    
    # Location Information
    hospital_name = models.CharField(max_length=200)
    address = models.TextField()
    city = models.CharField(max_length=100)
    region = models.ForeignKey(Region, on_delete=models.CASCADE)
    
    # Professional Information
    years_experience = models.PositiveIntegerField(help_text="Years of experience")
    medical_license = models.CharField(max_length=50, help_text="Medical license number")
    education = models.TextField(help_text="Educational background")
    certifications = models.TextField(blank=True, help_text="Professional certifications")
    
    # Services and Languages
    services_offered = models.TextField(help_text="Services and treatments offered")
    languages_spoken = models.CharField(max_length=200, default="English")
    
    # Availability and Preferences
    accepts_new_patients = models.BooleanField(default=True)
    accepts_insurance = models.BooleanField(default=True)
    insurance_accepted = models.TextField(blank=True, help_text="Insurance plans accepted")
    consultation_fee_range = models.CharField(max_length=50, blank=True)
    
    # Verification and Status
    is_verified = models.BooleanField(default=False)
    verification_date = models.DateTimeField(null=True, blank=True)
    verified_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True)
    is_active = models.BooleanField(default=True)
    
    # Metadata
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    created_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name='created_providers')
    
    class Meta:
        ordering = ['last_name', 'first_name']
        indexes = [
            models.Index(fields=['region', 'provider_type']),
            models.Index(fields=['is_verified', 'is_active']),
            models.Index(fields=['accepts_new_patients']),
        ]
    
    def __str__(self):
        return f"{self.title} {self.first_name} {self.last_name} - {self.hospital_name}"
    
    @property
    def full_name(self):
        return f"{self.title} {self.first_name} {self.last_name}"
    
    @property
    def specialty_names(self):
        return ", ".join([s.name for s in self.specialties.all()])

class ProviderRating(models.Model):
    """Patient ratings and reviews for providers"""
    provider = models.ForeignKey(HealthcareProvider, on_delete=models.CASCADE, related_name='ratings')
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    rating = models.PositiveIntegerField(choices=[(i, i) for i in range(1, 6)])  # 1-5 stars
    review = models.TextField(blank=True)
    is_anonymous = models.BooleanField(default=False)
    is_approved = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        unique_together = ['provider', 'user']
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.rating} stars for {self.provider.full_name}"

class ProviderAvailability(models.Model):
    """Provider availability schedule"""
    DAYS_OF_WEEK = [
        ('monday', 'Monday'),
        ('tuesday', 'Tuesday'),
        ('wednesday', 'Wednesday'),
        ('thursday', 'Thursday'),
        ('friday', 'Friday'),
        ('saturday', 'Saturday'),
        ('sunday', 'Sunday'),
    ]
    
    provider = models.ForeignKey(HealthcareProvider, on_delete=models.CASCADE, related_name='availability')
    day_of_week = models.CharField(max_length=10, choices=DAYS_OF_WEEK)
    start_time = models.TimeField()
    end_time = models.TimeField()
    is_active = models.BooleanField(default=True)
    
    class Meta:
        unique_together = ['provider', 'day_of_week']
        ordering = ['day_of_week', 'start_time']
    
    def __str__(self):
        return f"{self.provider.full_name} - {self.day_of_week} {self.start_time}-{self.end_time}"