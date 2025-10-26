from django.contrib import admin
from django.utils.html import format_html
from django.urls import reverse
from django.utils.safestring import mark_safe
from .models import VolunteerOpportunity, VolunteerApplication, VolunteerProfile, VolunteerHours, VolunteerAssignment

@admin.register(VolunteerOpportunity)
class VolunteerOpportunityAdmin(admin.ModelAdmin):
    list_display = ['title', 'category', 'commitment_level', 'location', 'is_active', 'applications_count', 'created_at']
    list_filter = ['category', 'commitment_level', 'location', 'is_active', 'created_at']
    search_fields = ['title', 'description', 'category']
    readonly_fields = ['created_at', 'updated_at']
    
    fieldsets = (
        ('Basic Information', {
            'fields': ('title', 'description', 'category', 'is_active')
        }),
        ('Requirements', {
            'fields': ('commitment_level', 'location', 'requirements', 'skills_needed', 'training_provided')
        }),
        ('Timestamps', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )
    
    def applications_count(self, obj):
        count = obj.applications.count()
        if count > 0:
            url = reverse('admin:volunteers_volunteerapplication_changelist') + f'?opportunity__id__exact={obj.id}'
            return format_html('<a href="{}">{} applications</a>', url, count)
        return '0 applications'
    applications_count.short_description = 'Applications'

@admin.register(VolunteerApplication)
class VolunteerApplicationAdmin(admin.ModelAdmin):
    list_display = ['full_name', 'opportunity', 'status', 'applied_at', 'reviewed_at', 'user_link']
    list_filter = ['status', 'opportunity', 'applied_at', 'relevant_experience', 'availability']
    search_fields = ['full_name', 'email', 'user__username', 'opportunity__title']
    readonly_fields = ['applied_at', 'user_link', 'opportunity_link']
    
    fieldsets = (
        ('Application Info', {
            'fields': ('user_link', 'opportunity_link', 'status', 'applied_at', 'reviewed_at', 'reviewed_by')
        }),
        ('Personal Information', {
            'fields': ('full_name', 'email', 'phone', 'city', 'region')
        }),
        ('Availability & Experience', {
            'fields': ('availability', 'relevant_experience', 'experience_details', 'skills', 'languages_spoken')
        }),
        ('Background', {
            'fields': ('education_background', 'employment_status', 'motivation')
        }),
        ('Emergency Contact', {
            'fields': ('emergency_contact_name', 'emergency_contact_phone', 'emergency_contact_relationship')
        }),
        ('Status & Verification', {
            'fields': ('background_check_completed', 'orientation_completed', 'additional_comments')
        }),
    )
    
    actions = ['approve_applications', 'reject_applications', 'mark_under_review']
    
    def user_link(self, obj):
        if obj.user:
            url = reverse('admin:authentication_user_change', args=[obj.user.id])
            return format_html('<a href="{}">{}</a>', url, obj.user.username)
        return '-'
    user_link.short_description = 'User Account'
    
    def opportunity_link(self, obj):
        url = reverse('admin:volunteers_volunteeropportunity_change', args=[obj.opportunity.id])
        return format_html('<a href="{}">{}</a>', url, obj.opportunity.title)
    opportunity_link.short_description = 'Opportunity'
    
    def approve_applications(self, request, queryset):
        updated = queryset.update(status='approved', reviewed_by=request.user)
        self.message_user(request, f'{updated} applications approved.')
    approve_applications.short_description = 'Approve selected applications'
    
    def reject_applications(self, request, queryset):
        updated = queryset.update(status='rejected', reviewed_by=request.user)
        self.message_user(request, f'{updated} applications rejected.')
    reject_applications.short_description = 'Reject selected applications'
    
    def mark_under_review(self, request, queryset):
        updated = queryset.update(status='under_review', reviewed_by=request.user)
        self.message_user(request, f'{updated} applications marked under review.')
    mark_under_review.short_description = 'Mark as under review'

@admin.register(VolunteerProfile)
class VolunteerProfileAdmin(admin.ModelAdmin):
    list_display = ['user', 'volunteer_id', 'status', 'start_date', 'total_hours', 'performance_rating']
    list_filter = ['status', 'start_date', 'preferred_communication']
    search_fields = ['user__username', 'user__first_name', 'user__last_name', 'volunteer_id']
    readonly_fields = ['volunteer_id', 'created_at', 'updated_at', 'user_link']
    
    fieldsets = (
        ('Basic Information', {
            'fields': ('user_link', 'volunteer_id', 'status', 'start_date')
        }),
        ('Service Information', {
            'fields': ('total_hours', 'performance_rating', 'preferred_communication')
        }),
        ('Training & Recognition', {
            'fields': ('training_completed', 'certifications', 'recognition_awards')
        }),
        ('Timestamps', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )
    
    def user_link(self, obj):
        url = reverse('admin:authentication_user_change', args=[obj.user.id])
        return format_html('<a href="{}">{}</a>', url, obj.user.get_full_name() or obj.user.username)
    user_link.short_description = 'User Account'

@admin.register(VolunteerHours)
class VolunteerHoursAdmin(admin.ModelAdmin):
    list_display = ['volunteer', 'opportunity', 'date', 'hours', 'verified_by', 'verified_at']
    list_filter = ['date', 'verified_at', 'opportunity']
    search_fields = ['volunteer__user__username', 'volunteer__user__first_name', 'volunteer__user__last_name', 'opportunity__title']
    readonly_fields = ['created_at']
    
    fieldsets = (
        ('Hour Log', {
            'fields': ('volunteer', 'opportunity', 'date', 'hours', 'description')
        }),
        ('Verification', {
            'fields': ('verified_by', 'verified_at')
        }),
        ('Timestamps', {
            'fields': ('created_at',),
            'classes': ('collapse',)
        }),
    )
    
    actions = ['verify_hours']
    
    def verify_hours(self, request, queryset):
        from django.utils import timezone
        updated = queryset.update(verified_by=request.user, verified_at=timezone.now())
        self.message_user(request, f'{updated} hour logs verified.')
    verify_hours.short_description = 'Verify selected hour logs'

@admin.register(VolunteerAssignment)
class VolunteerAssignmentAdmin(admin.ModelAdmin):
    list_display = ['volunteer', 'opportunity', 'assigned_at', 'is_active', 'hours_logged']
    list_filter = ['is_active', 'assigned_at', 'opportunity']
    search_fields = ['volunteer__user__username', 'opportunity__title']
    readonly_fields = ['assigned_at']