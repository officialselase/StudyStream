from django.contrib import admin
from .models import ResearchStudy, ResearchParticipant, ResearchInterest


@admin.register(ResearchStudy)
class ResearchStudyAdmin(admin.ModelAdmin):
    list_display = [
        'title', 'study_type', 'status', 'location', 
        'principal_investigator', 'participant_count', 'created_at'
    ]
    list_filter = ['study_type', 'status', 'location', 'created_at']
    search_fields = ['title', 'description', 'principal_investigator', 'institution']
    readonly_fields = ['created_at', 'updated_at']
    
    fieldsets = (
        ('Basic Information', {
            'fields': ('title', 'description', 'detailed_description', 'study_type', 'status')
        }),
        ('Eligibility', {
            'fields': ('min_age', 'max_age', 'cancer_types', 'eligibility_criteria', 'exclusion_criteria')
        }),
        ('Study Details', {
            'fields': ('duration', 'location', 'principal_investigator', 'institution', 
                      'contact_email', 'contact_phone')
        }),
        ('Participation Information', {
            'fields': ('time_commitment', 'compensation', 'benefits', 'risks')
        }),
        ('Administrative', {
            'fields': ('irb_approval', 'registration_number', 'created_at', 'updated_at')
        }),
    )
    
    def participant_count(self, obj):
        return obj.participants.count()
    participant_count.short_description = 'Participants'


@admin.register(ResearchParticipant)
class ResearchParticipantAdmin(admin.ModelAdmin):
    list_display = [
        'name', 'email', 'study', 'cancer_status', 'status', 
        'age', 'location', 'created_at'
    ]
    list_filter = ['status', 'cancer_status', 'study', 'location', 'created_at']
    search_fields = ['name', 'email', 'cancer_type', 'study__title']
    readonly_fields = ['created_at', 'updated_at']
    
    fieldsets = (
        ('Application Information', {
            'fields': ('study', 'status', 'notes')
        }),
        ('Personal Information', {
            'fields': ('name', 'email', 'phone', 'age', 'location')
        }),
        ('Cancer Information', {
            'fields': ('cancer_status', 'cancer_type', 'diagnosis_date', 
                      'current_treatment', 'treatment_history')
        }),
        ('Medical Information', {
            'fields': ('medical_conditions', 'medications')
        }),
        ('Participation Details', {
            'fields': ('motivation', 'availability', 'previous_research')
        }),
        ('Contact Preferences', {
            'fields': ('consent_to_contact', 'preferred_contact_method')
        }),
        ('Timestamps', {
            'fields': ('created_at', 'updated_at')
        }),
    )
    
    actions = ['mark_as_eligible', 'mark_as_contacted', 'mark_as_enrolled']
    
    def mark_as_eligible(self, request, queryset):
        queryset.update(status='eligible')
        self.message_user(request, f"{queryset.count()} participants marked as eligible.")
    mark_as_eligible.short_description = "Mark selected participants as eligible"
    
    def mark_as_contacted(self, request, queryset):
        queryset.update(status='contacted')
        self.message_user(request, f"{queryset.count()} participants marked as contacted.")
    mark_as_contacted.short_description = "Mark selected participants as contacted"
    
    def mark_as_enrolled(self, request, queryset):
        queryset.update(status='enrolled')
        self.message_user(request, f"{queryset.count()} participants marked as enrolled.")
    mark_as_enrolled.short_description = "Mark selected participants as enrolled"


@admin.register(ResearchInterest)
class ResearchInterestAdmin(admin.ModelAdmin):
    list_display = [
        'name', 'email', 'cancer_experience', 'location', 
        'willing_to_travel', 'contact_frequency', 'created_at'
    ]
    list_filter = [
        'cancer_experience', 'willing_to_travel', 'contact_frequency', 
        'newsletter_subscription', 'created_at'
    ]
    search_fields = ['name', 'email', 'location', 'cancer_types_of_interest']
    readonly_fields = ['created_at', 'updated_at']
    
    fieldsets = (
        ('Personal Information', {
            'fields': ('name', 'email', 'phone', 'location')
        }),
        ('Research Interests', {
            'fields': ('interest_areas', 'cancer_types_of_interest', 'preferred_study_types')
        }),
        ('Background', {
            'fields': ('cancer_experience', 'research_experience')
        }),
        ('Preferences', {
            'fields': ('willing_to_travel', 'max_travel_distance')
        }),
        ('Communication', {
            'fields': ('newsletter_subscription', 'contact_frequency')
        }),
        ('Timestamps', {
            'fields': ('created_at', 'updated_at')
        }),
    )
    
    def get_readonly_fields(self, request, obj=None):
        readonly_fields = list(self.readonly_fields)
        if obj:  # Editing an existing object
            readonly_fields.append('email')  # Make email readonly when editing
        return readonly_fields