from django.contrib import admin
from django.utils.html import format_html
from .models import Specialty, Region, HealthcareProvider, ProviderRating, ProviderAvailability

@admin.register(Specialty)
class SpecialtyAdmin(admin.ModelAdmin):
    list_display = ['name', 'is_active', 'created_at']
    list_filter = ['is_active']
    search_fields = ['name']
    ordering = ['name']

@admin.register(Region)
class RegionAdmin(admin.ModelAdmin):
    list_display = ['name', 'is_active']
    list_filter = ['is_active']
    search_fields = ['name']
    ordering = ['name']

class ProviderAvailabilityInline(admin.TabularInline):
    model = ProviderAvailability
    extra = 0

class ProviderRatingInline(admin.TabularInline):
    model = ProviderRating
    extra = 0
    readonly_fields = ['user', 'rating', 'review', 'created_at']

@admin.register(HealthcareProvider)
class HealthcareProviderAdmin(admin.ModelAdmin):
    list_display = [
        'full_name', 'provider_type', 'hospital_name', 'region', 
        'is_verified', 'accepts_new_patients', 'is_active'
    ]
    list_filter = [
        'provider_type', 'region', 'is_verified', 'accepts_new_patients', 
        'is_active', 'specialties'
    ]
    search_fields = [
        'first_name', 'last_name', 'hospital_name', 'city', 
        'medical_license', 'phone', 'email'
    ]
    filter_horizontal = ['specialties']
    inlines = [ProviderAvailabilityInline, ProviderRatingInline]
    
    fieldsets = (
        ('Basic Information', {
            'fields': ('title', 'first_name', 'last_name', 'provider_type', 'specialties')
        }),
        ('Contact Information', {
            'fields': ('phone', 'email', 'website')
        }),
        ('Location', {
            'fields': ('hospital_name', 'address', 'city', 'region')
        }),
        ('Professional Information', {
            'fields': ('years_experience', 'medical_license', 'education', 'certifications')
        }),
        ('Services', {
            'fields': ('services_offered', 'languages_spoken')
        }),
        ('Availability & Fees', {
            'fields': ('accepts_new_patients', 'accepts_insurance', 'insurance_accepted', 'consultation_fee_range')
        }),
        ('Verification', {
            'fields': ('is_verified', 'verification_date', 'verified_by')
        }),
        ('Status', {
            'fields': ('is_active', 'created_by')
        }),
    )
    
    readonly_fields = ['created_at', 'updated_at']
    
    def get_queryset(self, request):
        return super().get_queryset(request).select_related('region').prefetch_related('specialties')
    
    def save_model(self, request, obj, form, change):
        if not change:  # Creating new provider
            obj.created_by = request.user
        if obj.is_verified and not obj.verification_date:
            obj.verified_by = request.user
            from django.utils import timezone
            obj.verification_date = timezone.now()
        super().save_model(request, obj, form, change)

@admin.register(ProviderRating)
class ProviderRatingAdmin(admin.ModelAdmin):
    list_display = ['provider', 'rating', 'user', 'is_anonymous', 'is_approved', 'created_at']
    list_filter = ['rating', 'is_anonymous', 'is_approved', 'created_at']
    search_fields = ['provider__first_name', 'provider__last_name', 'user__username', 'review']
    readonly_fields = ['created_at']
    
    def get_queryset(self, request):
        return super().get_queryset(request).select_related('provider', 'user')

@admin.register(ProviderAvailability)
class ProviderAvailabilityAdmin(admin.ModelAdmin):
    list_display = ['provider', 'day_of_week', 'start_time', 'end_time', 'is_active']
    list_filter = ['day_of_week', 'is_active']
    search_fields = ['provider__first_name', 'provider__last_name']
    
    def get_queryset(self, request):
        return super().get_queryset(request).select_related('provider')