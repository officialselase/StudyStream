from django.contrib import admin
from django.utils.html import format_html
from django.urls import reverse
from django.utils.safestring import mark_safe
from .models import (
    Donation, DonationSubscription, DonationCampaign, 
    DonorProfile, DonationImpactReport, StockDonation,
    PlannedGift, CorporatePartnership, GivingInquiry
)


@admin.register(DonationCampaign)
class DonationCampaignAdmin(admin.ModelAdmin):
    list_display = ['name', 'goal_amount', 'current_amount', 'progress_bar', 'is_active', 'start_date', 'end_date']
    list_filter = ['is_active', 'start_date', 'end_date']
    search_fields = ['name', 'description']
    readonly_fields = ['current_amount', 'progress_percentage', 'created_at', 'updated_at']
    
    fieldsets = (
        ('Campaign Information', {
            'fields': ('name', 'description', 'goal_amount', 'current_amount', 'progress_percentage')
        }),
        ('Timeline', {
            'fields': ('start_date', 'end_date', 'is_active')
        }),
        ('Metadata', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )
    
    def progress_bar(self, obj):
        percentage = obj.progress_percentage
        color = 'green' if percentage >= 75 else 'orange' if percentage >= 50 else 'red'
        return format_html(
            '<div style="width: 100px; background-color: #f0f0f0; border-radius: 3px;">'
            '<div style="width: {}%; background-color: {}; height: 20px; border-radius: 3px; text-align: center; color: white; font-size: 12px; line-height: 20px;">'
            '{}%</div></div>',
            percentage, color, round(percentage, 1)
        )
    progress_bar.short_description = 'Progress'


@admin.register(Donation)
class DonationAdmin(admin.ModelAdmin):
    list_display = ['id', 'donor_display_name', 'amount', 'donation_type', 'payment_method', 'status', 'created_at']
    list_filter = ['donation_type', 'payment_method', 'status', 'is_anonymous', 'created_at']
    search_fields = ['donor__username', 'donor__email', 'donor_first_name', 'donor_last_name', 'donor_email']
    readonly_fields = ['id', 'donor_display_name', 'net_amount', 'created_at', 'updated_at']
    
    fieldsets = (
        ('Donation Information', {
            'fields': ('id', 'amount', 'donation_type', 'payment_method', 'status', 'net_amount')
        }),
        ('Donor Information', {
            'fields': ('donor', 'donor_display_name', 'donor_first_name', 'donor_last_name', 'donor_email', 'donor_phone', 'is_anonymous')
        }),
        ('Dedication', {
            'fields': ('dedication_type', 'dedication_name', 'dedication_message'),
            'classes': ('collapse',)
        }),
        ('Payment Processing', {
            'fields': ('payment_processor_id', 'payment_processor_fee'),
            'classes': ('collapse',)
        }),
        ('Associations', {
            'fields': ('campaign', 'subscription'),
            'classes': ('collapse',)
        }),
        ('Preferences', {
            'fields': ('send_updates',),
            'classes': ('collapse',)
        }),
        ('Metadata', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )
    
    def get_queryset(self, request):
        return super().get_queryset(request).select_related('donor', 'campaign', 'subscription')


@admin.register(DonationSubscription)
class DonationSubscriptionAdmin(admin.ModelAdmin):
    list_display = ['id', 'donor_display_name', 'amount', 'frequency', 'status', 'next_payment_date', 'total_donated']
    list_filter = ['frequency', 'status', 'payment_method', 'is_anonymous', 'created_at']
    search_fields = ['donor__username', 'donor__email', 'donor_first_name', 'donor_last_name', 'donor_email']
    readonly_fields = ['id', 'donor_display_name', 'total_donated', 'annual_amount', 'start_date', 'created_at', 'updated_at']
    
    fieldsets = (
        ('Subscription Information', {
            'fields': ('id', 'amount', 'frequency', 'status', 'annual_amount', 'total_donated')
        }),
        ('Donor Information', {
            'fields': ('donor', 'donor_display_name', 'donor_first_name', 'donor_last_name', 'donor_email', 'donor_phone', 'is_anonymous')
        }),
        ('Payment Information', {
            'fields': ('payment_method', 'payment_processor_subscription_id')
        }),
        ('Schedule', {
            'fields': ('start_date', 'next_payment_date', 'last_payment_date', 'end_date')
        }),
        ('Dedication', {
            'fields': ('dedication_type', 'dedication_name', 'dedication_message'),
            'classes': ('collapse',)
        }),
        ('Associations', {
            'fields': ('campaign',),
            'classes': ('collapse',)
        }),
        ('Preferences', {
            'fields': ('send_updates',),
            'classes': ('collapse',)
        }),
        ('Metadata', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )
    
    def get_queryset(self, request):
        return super().get_queryset(request).select_related('donor', 'campaign')


@admin.register(DonorProfile)
class DonorProfileAdmin(admin.ModelAdmin):
    list_display = ['user', 'recognition_tier', 'total_donated', 'donation_count', 'last_donation_date']
    list_filter = ['recognition_level', 'preferred_payment_method', 'first_donation_date', 'last_donation_date']
    search_fields = ['user__username', 'user__email', 'user__first_name', 'user__last_name']
    readonly_fields = ['recognition_tier', 'total_donated', 'donation_count', 'first_donation_date', 'last_donation_date', 'created_at', 'updated_at']
    
    fieldsets = (
        ('User Information', {
            'fields': ('user', 'recognition_tier')
        }),
        ('Donation Summary', {
            'fields': ('total_donated', 'donation_count', 'first_donation_date', 'last_donation_date')
        }),
        ('Preferences', {
            'fields': ('preferred_payment_method', 'recognition_level', 'communication_preferences')
        }),
        ('Engagement', {
            'fields': ('impact_reports_sent', 'last_impact_report_sent'),
            'classes': ('collapse',)
        }),
        ('Metadata', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )
    
    def get_queryset(self, request):
        return super().get_queryset(request).select_related('user')


@admin.register(DonationImpactReport)
class DonationImpactReportAdmin(admin.ModelAdmin):
    list_display = ['title', 'report_period_start', 'report_period_end', 'total_donations_received', 'patients_supported', 'is_published']
    list_filter = ['is_published', 'report_period_start', 'report_period_end']
    search_fields = ['title', 'description']
    readonly_fields = ['created_at', 'updated_at']
    
    fieldsets = (
        ('Report Information', {
            'fields': ('title', 'description', 'report_period_start', 'report_period_end', 'is_published')
        }),
        ('Impact Metrics', {
            'fields': ('patients_supported', 'resources_distributed', 'counseling_sessions', 'transportation_assistance')
        }),
        ('Financial Summary', {
            'fields': ('total_donations_received', 'total_expenses')
        }),
        ('Content', {
            'fields': ('report_content', 'report_file')
        }),
        ('Metadata', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )


# Inline admin for donations in subscription admin
class DonationInline(admin.TabularInline):
    model = Donation
    extra = 0
    readonly_fields = ['amount', 'status', 'created_at']
    fields = ['amount', 'status', 'created_at']
    can_delete = False
    
    def has_add_permission(self, request, obj=None):
        return False


# Add the inline to subscription admin
DonationSubscriptionAdmin.inlines = [DonationInline]

@admin.register(StockDonation)
class StockDonationAdmin(admin.ModelAdmin):
    list_display = ['donor_display_name', 'stock_symbol', 'stock_name', 'number_of_shares', 'estimated_value', 'status', 'created_at']
    list_filter = ['stock_type', 'status', 'is_anonymous', 'created_at']
    search_fields = ['donor__username', 'donor__email', 'donor_first_name', 'donor_last_name', 'stock_symbol', 'stock_name']
    readonly_fields = ['id', 'donor_display_name', 'created_at', 'updated_at']
    
    fieldsets = (
        ('Stock Information', {
            'fields': ('id', 'stock_symbol', 'stock_name', 'stock_type', 'number_of_shares', 'estimated_value', 'final_value')
        }),
        ('Donor Information', {
            'fields': ('donor', 'donor_display_name', 'donor_first_name', 'donor_last_name', 'donor_email', 'donor_phone', 'is_anonymous')
        }),
        ('Broker Information', {
            'fields': ('broker_name', 'broker_contact', 'account_number'),
            'classes': ('collapse',)
        }),
        ('Processing Timeline', {
            'fields': ('status', 'transfer_date', 'received_date', 'sale_date')
        }),
        ('Dedication', {
            'fields': ('dedication_type', 'dedication_name', 'dedication_message'),
            'classes': ('collapse',)
        }),
        ('Notes', {
            'fields': ('notes',),
            'classes': ('collapse',)
        }),
        ('Metadata', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )
    
    def get_queryset(self, request):
        return super().get_queryset(request).select_related('donor')


@admin.register(PlannedGift)
class PlannedGiftAdmin(admin.ModelAdmin):
    list_display = ['donor_display_name', 'gift_type', 'estimated_value', 'status', 'document_date', 'created_at']
    list_filter = ['gift_type', 'status', 'recognition_preference', 'is_anonymous', 'created_at']
    search_fields = ['donor__username', 'donor__email', 'donor_first_name', 'donor_last_name', 'attorney_name']
    readonly_fields = ['id', 'donor_display_name', 'created_at', 'updated_at']
    
    fieldsets = (
        ('Gift Information', {
            'fields': ('id', 'gift_type', 'estimated_value', 'percentage_of_estate', 'status')
        }),
        ('Donor Information', {
            'fields': ('donor', 'donor_display_name', 'donor_first_name', 'donor_last_name', 'donor_email', 'donor_phone', 'is_anonymous')
        }),
        ('Legal Information', {
            'fields': ('attorney_name', 'attorney_contact', 'document_date'),
            'classes': ('collapse',)
        }),
        ('Recognition', {
            'fields': ('recognition_preference',)
        }),
        ('Dedication', {
            'fields': ('dedication_type', 'dedication_name', 'dedication_message'),
            'classes': ('collapse',)
        }),
        ('Notes', {
            'fields': ('notes', 'confidential_notes'),
            'classes': ('collapse',)
        }),
        ('Metadata', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )
    
    def get_queryset(self, request):
        return super().get_queryset(request).select_related('donor')


@admin.register(CorporatePartnership)
class CorporatePartnershipAdmin(admin.ModelAdmin):
    list_display = ['company_name', 'partnership_type', 'annual_commitment', 'status', 'start_date', 'end_date']
    list_filter = ['partnership_type', 'status', 'company_size', 'recognition_level', 'created_at']
    search_fields = ['company_name', 'primary_contact_name', 'primary_contact_email']
    readonly_fields = ['id', 'created_at', 'updated_at']
    
    fieldsets = (
        ('Company Information', {
            'fields': ('id', 'company_name', 'company_website', 'company_size')
        }),
        ('Contact Information', {
            'fields': ('primary_contact_name', 'primary_contact_title', 'primary_contact_email', 'primary_contact_phone')
        }),
        ('Partnership Details', {
            'fields': ('partnership_type', 'annual_commitment', 'partnership_duration', 'start_date', 'end_date', 'status')
        }),
        ('Recognition & Benefits', {
            'fields': ('recognition_level', 'benefits_provided'),
            'classes': ('collapse',)
        }),
        ('Notes', {
            'fields': ('notes',),
            'classes': ('collapse',)
        }),
        ('Metadata', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )


@admin.register(GivingInquiry)
class GivingInquiryAdmin(admin.ModelAdmin):
    list_display = ['name', 'inquiry_type', 'status', 'assigned_to', 'follow_up_date', 'created_at']
    list_filter = ['inquiry_type', 'status', 'assigned_to', 'created_at']
    search_fields = ['name', 'email', 'message']
    readonly_fields = ['id', 'created_at', 'updated_at']
    
    fieldsets = (
        ('Contact Information', {
            'fields': ('id', 'name', 'email', 'phone')
        }),
        ('Inquiry Details', {
            'fields': ('inquiry_type', 'message')
        }),
        ('Follow-up', {
            'fields': ('status', 'assigned_to', 'follow_up_date', 'notes')
        }),
        ('Metadata', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )
    
    actions = ['mark_as_contacted', 'mark_as_completed']
    
    def mark_as_contacted(self, request, queryset):
        queryset.update(status='contacted')
        self.message_user(request, f"{queryset.count()} inquiries marked as contacted.")
    mark_as_contacted.short_description = "Mark selected inquiries as contacted"
    
    def mark_as_completed(self, request, queryset):
        queryset.update(status='completed')
        self.message_user(request, f"{queryset.count()} inquiries marked as completed.")
    mark_as_completed.short_description = "Mark selected inquiries as completed"