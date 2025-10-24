from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from django.utils.html import format_html
from django.urls import reverse
from django.utils.safestring import mark_safe
from .models import User, UserSession, SecurityEvent

@admin.register(User)
class UserAdmin(BaseUserAdmin):
    """
    Enhanced User admin with security features
    """
    list_display = [
        'email', 'display_name', 'is_active', 'is_staff', 
        'is_anonymous_user', 'mfa_enabled', 'failed_login_attempts',
        'created_at', 'last_login'
    ]
    list_filter = [
        'is_active', 'is_staff', 'is_superuser', 'is_anonymous_user',
        'mfa_enabled', 'profile_visibility', 'created_at'
    ]
    search_fields = ['email', 'username', 'display_name']
    ordering = ['-created_at']
    
    fieldsets = (
        (None, {
            'fields': ('username', 'email', 'password')
        }),
        ('Personal Info', {
            'fields': ('display_name', 'first_name', 'last_name')
        }),
        ('Permissions', {
            'fields': ('is_active', 'is_staff', 'is_superuser', 'groups', 'user_permissions')
        }),
        ('Privacy Settings', {
            'fields': ('profile_visibility', 'is_anonymous_user')
        }),
        ('Security', {
            'fields': (
                'mfa_enabled', 'failed_login_attempts', 'account_locked_until',
                'last_password_change', 'last_login_ip'
            ),
            'classes': ('collapse',)
        }),
        ('Audit Trail', {
            'fields': ('date_joined', 'last_login', 'created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )
    
    readonly_fields = [
        'created_at', 'updated_at', 'date_joined', 'last_login',
        'failed_login_attempts', 'last_login_ip'
    ]
    
    def get_queryset(self, request):
        return super().get_queryset(request).select_related()


@admin.register(UserSession)
class UserSessionAdmin(admin.ModelAdmin):
    """
    User session management in admin
    """
    list_display = [
        'user', 'ip_address', 'device_info', 'login_method',
        'is_active', 'is_suspicious', 'created_at', 'expires_at'
    ]
    list_filter = [
        'is_active', 'is_suspicious', 'login_method', 'created_at'
    ]
    search_fields = ['user__email', 'ip_address', 'user_agent']
    ordering = ['-created_at']
    
    fieldsets = (
        (None, {
            'fields': ('user', 'session_key', 'is_active')
        }),
        ('Device Information', {
            'fields': ('ip_address', 'user_agent', 'device_fingerprint')
        }),
        ('Security', {
            'fields': ('login_method', 'is_suspicious')
        }),
        ('Timestamps', {
            'fields': ('created_at', 'last_activity', 'expires_at'),
            'classes': ('collapse',)
        }),
    )
    
    readonly_fields = ['created_at', 'last_activity']
    
    def device_info(self, obj):
        """Display shortened device info"""
        if len(obj.user_agent) > 50:
            return obj.user_agent[:50] + '...'
        return obj.user_agent
    device_info.short_description = 'Device'


@admin.register(SecurityEvent)
class SecurityEventAdmin(admin.ModelAdmin):
    """
    Security event monitoring in admin
    """
    list_display = [
        'event_type', 'user', 'ip_address', 'created_at', 'details_summary'
    ]
    list_filter = ['event_type', 'created_at']
    search_fields = ['user__email', 'ip_address', 'event_type']
    ordering = ['-created_at']
    
    fieldsets = (
        (None, {
            'fields': ('event_type', 'user', 'ip_address')
        }),
        ('Request Details', {
            'fields': ('user_agent', 'details_formatted'),
            'classes': ('collapse',)
        }),
        ('Timestamp', {
            'fields': ('created_at',)
        }),
    )
    
    readonly_fields = ['created_at', 'details_formatted']
    
    def details_summary(self, obj):
        """Display summary of event details"""
        if obj.details:
            path = obj.details.get('path', '')
            method = obj.details.get('method', '')
            return f"{method} {path}" if method and path else str(obj.details)[:50]
        return '-'
    details_summary.short_description = 'Details'
    
    def details_formatted(self, obj):
        """Display formatted JSON details"""
        if obj.details:
            import json
            formatted = json.dumps(obj.details, indent=2)
            return format_html('<pre>{}</pre>', formatted)
        return '-'
    details_formatted.short_description = 'Event Details'
    
    def has_add_permission(self, request):
        """Security events should not be manually created"""
        return False
    
    def has_change_permission(self, request, obj=None):
        """Security events should not be modified"""
        return False