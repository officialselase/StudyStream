from django.contrib import admin
from django.utils.html import format_html
from django.urls import reverse
from django.utils.safestring import mark_safe
from .models import (
    ResourceCategory, EducationalResource, ResourceLike, 
    ResourceBookmark, ResourceFeedback, ResourceView,
    ClinicalTrial, TrialInterest, TrialView,
    LearningCourse, CourseModule, CourseLessson, CourseEnrollment,
    LessonProgress, CourseRating, LearningMaterial, MaterialDownload
)

@admin.register(ResourceCategory)
class ResourceCategoryAdmin(admin.ModelAdmin):
    list_display = ['name', 'parent', 'resource_count', 'is_active', 'sort_order', 'created_at']
    list_filter = ['is_active', 'parent', 'created_at']
    search_fields = ['name', 'description']
    prepopulated_fields = {'slug': ('name',)}
    ordering = ['sort_order', 'name']
    
    def resource_count(self, obj):
        count = obj.resources.filter(is_published=True).count()
        if count > 0:
            url = reverse('admin:content_educationalresource_changelist') + f'?category__id__exact={obj.id}'
            return format_html('<a href="{}">{} resources</a>', url, count)
        return '0 resources'
    resource_count.short_description = 'Published Resources'

@admin.register(EducationalResource)
class EducationalResourceAdmin(admin.ModelAdmin):
    list_display = ['title', 'resource_type', 'category', 'difficulty_level', 'is_published', 
                   'is_featured', 'view_count', 'like_count', 'published_at']
    list_filter = ['resource_type', 'category', 'difficulty_level', 'is_published', 
                  'is_featured', 'target_audience', 'created_at']
    search_fields = ['title', 'description', 'content', 'author', 'tags']
    prepopulated_fields = {'slug': ('title',)}
    readonly_fields = ['view_count', 'like_count', 'download_count', 'reading_time', 
                      'created_at', 'updated_at']
    
    fieldsets = (
        ('Basic Information', {
            'fields': ('title', 'slug', 'description', 'resource_type', 'category')
        }),
        ('Content', {
            'fields': ('content', 'external_url', 'video_url', 'download_url')
        }),
        ('Metadata', {
            'fields': ('target_audience', 'difficulty_level', 'author', 'reviewed_by', 
                      'medical_disclaimer', 'tags', 'keywords')
        }),
        ('Publishing', {
            'fields': ('is_published', 'is_featured', 'published_at', 'last_reviewed')
        }),
        ('Statistics', {
            'fields': ('view_count', 'like_count', 'download_count', 'reading_time'),
            'classes': ('collapse',)
        }),
        ('Timestamps', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        })
    )
    
    actions = ['make_published', 'make_unpublished', 'make_featured', 'remove_featured']
    
    def make_published(self, request, queryset):
        updated = queryset.update(is_published=True)
        self.message_user(request, f'{updated} resources were successfully published.')
    make_published.short_description = "Mark selected resources as published"
    
    def make_unpublished(self, request, queryset):
        updated = queryset.update(is_published=False)
        self.message_user(request, f'{updated} resources were successfully unpublished.')
    make_unpublished.short_description = "Mark selected resources as unpublished"
    
    def make_featured(self, request, queryset):
        updated = queryset.update(is_featured=True)
        self.message_user(request, f'{updated} resources were successfully featured.')
    make_featured.short_description = "Mark selected resources as featured"
    
    def remove_featured(self, request, queryset):
        updated = queryset.update(is_featured=False)
        self.message_user(request, f'{updated} resources were removed from featured.')
    remove_featured.short_description = "Remove selected resources from featured"

@admin.register(ResourceLike)
class ResourceLikeAdmin(admin.ModelAdmin):
    list_display = ['user', 'resource', 'created_at']
    list_filter = ['created_at', 'resource__category']
    search_fields = ['user__username', 'resource__title']
    readonly_fields = ['created_at']

@admin.register(ResourceBookmark)
class ResourceBookmarkAdmin(admin.ModelAdmin):
    list_display = ['user', 'resource', 'created_at']
    list_filter = ['created_at', 'resource__category']
    search_fields = ['user__username', 'resource__title']
    readonly_fields = ['created_at']

@admin.register(ResourceFeedback)
class ResourceFeedbackAdmin(admin.ModelAdmin):
    list_display = ['resource', 'rating', 'user_display', 'is_anonymous', 'created_at']
    list_filter = ['rating', 'is_anonymous', 'created_at', 'resource__category']
    search_fields = ['resource__title', 'user__username', 'comment']
    readonly_fields = ['created_at']
    
    def user_display(self, obj):
        if obj.is_anonymous or not obj.user:
            return "Anonymous"
        return obj.user.username
    user_display.short_description = 'User'

@admin.register(ResourceView)
class ResourceViewAdmin(admin.ModelAdmin):
    list_display = ['resource', 'user', 'ip_address', 'created_at']
    list_filter = ['created_at', 'resource__category']
    search_fields = ['resource__title', 'user__username', 'ip_address']
    readonly_fields = ['created_at']
    
    def has_add_permission(self, request):
        return False  # Views are created automatically
    
    def has_change_permission(self, request, obj=None):
        return False  # Views should not be modified

@admin.register(ClinicalTrial)
class ClinicalTrialAdmin(admin.ModelAdmin):
    list_display = ['nct_id', 'brief_title', 'overall_status', 'phase', 'study_type', 
                   'is_available_in_ghana', 'is_featured', 'view_count', 'start_date']
    list_filter = ['overall_status', 'phase', 'study_type', 'is_available_in_ghana', 
                  'is_featured', 'start_date', 'created_at']
    search_fields = ['nct_id', 'title', 'brief_title', 'brief_summary', 'conditions', 'interventions']
    readonly_fields = ['view_count', 'created_at', 'updated_at']
    
    fieldsets = (
        ('Basic Information', {
            'fields': ('nct_id', 'title', 'brief_title', 'official_title')
        }),
        ('Study Details', {
            'fields': ('brief_summary', 'detailed_description', 'primary_purpose', 
                      'study_type', 'phase', 'overall_status')
        }),
        ('Dates', {
            'fields': ('start_date', 'completion_date', 'last_update_date')
        }),
        ('Medical Information', {
            'fields': ('conditions', 'interventions', 'keywords')
        }),
        ('Eligibility', {
            'fields': ('minimum_age', 'maximum_age', 'gender', 'healthy_volunteers', 
                      'eligibility_criteria')
        }),
        ('Contact & Locations', {
            'fields': ('contact_name', 'contact_phone', 'contact_email', 'locations', 
                      'lead_sponsor', 'collaborators')
        }),
        ('External Links', {
            'fields': ('clinicaltrials_gov_url', 'study_website')
        }),
        ('Ghana Information', {
            'fields': ('is_available_in_ghana', 'ghana_locations', 'ghana_contact_info'),
            'classes': ('collapse',)
        }),
        ('Settings', {
            'fields': ('is_featured', 'view_count')
        }),
        ('Timestamps', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        })
    )
    
    actions = ['make_featured', 'remove_featured', 'mark_recruiting', 'mark_completed']
    
    def make_featured(self, request, queryset):
        updated = queryset.update(is_featured=True)
        self.message_user(request, f'{updated} trials were successfully featured.')
    make_featured.short_description = "Mark selected trials as featured"
    
    def remove_featured(self, request, queryset):
        updated = queryset.update(is_featured=False)
        self.message_user(request, f'{updated} trials were removed from featured.')
    remove_featured.short_description = "Remove selected trials from featured"
    
    def mark_recruiting(self, request, queryset):
        updated = queryset.update(overall_status='recruiting')
        self.message_user(request, f'{updated} trials were marked as recruiting.')
    mark_recruiting.short_description = "Mark selected trials as recruiting"
    
    def mark_completed(self, request, queryset):
        updated = queryset.update(overall_status='completed')
        self.message_user(request, f'{updated} trials were marked as completed.')
    mark_completed.short_description = "Mark selected trials as completed"

@admin.register(TrialInterest)
class TrialInterestAdmin(admin.ModelAdmin):
    list_display = ['user', 'trial_nct_id', 'trial_title', 'created_at']
    list_filter = ['created_at', 'trial__overall_status', 'trial__phase']
    search_fields = ['user__username', 'trial__nct_id', 'trial__brief_title', 'notes']
    readonly_fields = ['created_at']
    
    def trial_nct_id(self, obj):
        return obj.trial.nct_id
    trial_nct_id.short_description = 'NCT ID'
    
    def trial_title(self, obj):
        return obj.trial.brief_title or obj.trial.title
    trial_title.short_description = 'Trial Title'

@admin.register(TrialView)
class TrialViewAdmin(admin.ModelAdmin):
    list_display = ['trial_nct_id', 'trial_title', 'user', 'ip_address', 'created_at']
    list_filter = ['created_at', 'trial__overall_status']
    search_fields = ['trial__nct_id', 'trial__brief_title', 'user__username', 'ip_address']
    readonly_fields = ['created_at']
    
    def trial_nct_id(self, obj):
        return obj.trial.nct_id
    trial_nct_id.short_description = 'NCT ID'
    
    def trial_title(self, obj):
        return obj.trial.brief_title or obj.trial.title
    trial_title.short_description = 'Trial Title'
    
    def has_add_permission(self, request):
        return False  # Views are created automatically
    
    def has_change_permission(self, request, obj=None):
        return False  # Views should not be modified

# Learning Portal Admin
class CourseModuleInline(admin.TabularInline):
    model = CourseModule
    extra = 1
    fields = ['title', 'description', 'sort_order', 'duration_minutes', 'is_published']

class CourseLesssonInline(admin.TabularInline):
    model = CourseLessson
    extra = 1
    fields = ['title', 'lesson_type', 'sort_order', 'duration_minutes', 'is_required', 'is_published']

@admin.register(LearningCourse)
class LearningCourseAdmin(admin.ModelAdmin):
    list_display = ['title', 'level', 'category', 'status', 'is_featured', 'enrollment_count', 'completion_rate', 'published_at']
    list_filter = ['status', 'level', 'category', 'is_featured', 'is_free', 'published_at']
    search_fields = ['title', 'description', 'instructor_name']
    prepopulated_fields = {'slug': ('title',)}
    readonly_fields = ['enrollment_count', 'completion_count', 'average_rating', 'completion_rate', 'created_at', 'updated_at']
    inlines = [CourseModuleInline]
    
    fieldsets = (
        ('Basic Information', {
            'fields': ('title', 'slug', 'description', 'detailed_description', 'category')
        }),
        ('Course Details', {
            'fields': ('level', 'duration_hours', 'learning_objectives', 'prerequisites', 'target_audience')
        }),
        ('Media', {
            'fields': ('thumbnail_url', 'intro_video_url')
        }),
        ('Instructor', {
            'fields': ('instructor_name', 'instructor_bio', 'instructor_credentials')
        }),
        ('Publishing', {
            'fields': ('status', 'is_featured', 'is_free', 'published_at')
        }),
        ('Metrics', {
            'fields': ('enrollment_count', 'completion_count', 'average_rating'),
            'classes': ('collapse',)
        }),
        ('Timestamps', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        })
    )

@admin.register(CourseModule)
class CourseModuleAdmin(admin.ModelAdmin):
    list_display = ['title', 'course', 'sort_order', 'duration_minutes', 'is_published']
    list_filter = ['course', 'is_published']
    search_fields = ['title', 'course__title']
    inlines = [CourseLesssonInline]

@admin.register(CourseLessson)
class CourseLesssonAdmin(admin.ModelAdmin):
    list_display = ['title', 'module', 'lesson_type', 'sort_order', 'duration_minutes', 'is_required', 'is_published']
    list_filter = ['lesson_type', 'is_required', 'is_published', 'module__course']
    search_fields = ['title', 'module__title', 'module__course__title']

@admin.register(CourseEnrollment)
class CourseEnrollmentAdmin(admin.ModelAdmin):
    list_display = ['user', 'course', 'progress_percentage', 'enrolled_at', 'started_at', 'completed_at']
    list_filter = ['enrolled_at', 'completed_at', 'course']
    search_fields = ['user__username', 'course__title']
    readonly_fields = ['enrolled_at', 'started_at', 'completed_at']

@admin.register(LessonProgress)
class LessonProgressAdmin(admin.ModelAdmin):
    list_display = ['user', 'lesson', 'is_completed', 'completion_percentage', 'time_spent_minutes', 'last_accessed_at']
    list_filter = ['is_completed', 'lesson__module__course', 'completed_at']
    search_fields = ['user__username', 'lesson__title']

@admin.register(CourseRating)
class CourseRatingAdmin(admin.ModelAdmin):
    list_display = ['user', 'course', 'rating', 'is_anonymous', 'created_at']
    list_filter = ['rating', 'is_anonymous', 'created_at', 'course']
    search_fields = ['user__username', 'course__title', 'review']

@admin.register(LearningMaterial)
class LearningMaterialAdmin(admin.ModelAdmin):
    list_display = ['title', 'material_type', 'category', 'course', 'is_featured', 'download_count', 'created_at']
    list_filter = ['material_type', 'category', 'is_featured', 'is_published', 'requires_enrollment', 'created_at']
    search_fields = ['title', 'description', 'tags']
    prepopulated_fields = {'slug': ('title',)}
    readonly_fields = ['download_count', 'view_count', 'created_at', 'updated_at']
    
    fieldsets = (
        ('Basic Information', {
            'fields': ('title', 'slug', 'description', 'material_type', 'category', 'course')
        }),
        ('Content', {
            'fields': ('file_url', 'external_url', 'preview_image_url', 'file_size_mb', 'language')
        }),
        ('Categorization', {
            'fields': ('tags', 'target_audience')
        }),
        ('Publishing', {
            'fields': ('is_published', 'is_featured', 'requires_enrollment')
        }),
        ('Metrics', {
            'fields': ('download_count', 'view_count'),
            'classes': ('collapse',)
        }),
        ('Timestamps', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        })
    )

@admin.register(MaterialDownload)
class MaterialDownloadAdmin(admin.ModelAdmin):
    list_display = ['material', 'user', 'ip_address', 'downloaded_at']
    list_filter = ['downloaded_at', 'material__material_type']
    search_fields = ['material__title', 'user__username']
    readonly_fields = ['downloaded_at']

# Educational Materials Ordering Admin
from .models import OrderableMaterial, MaterialOrder, MaterialOrderItem, MaterialOrderStatusHistory, MaterialWishlist

class MaterialOrderItemInline(admin.TabularInline):
    model = MaterialOrderItem
    extra = 0
    readonly_fields = ['total_cost']

@admin.register(OrderableMaterial)
class OrderableMaterialAdmin(admin.ModelAdmin):
    list_display = ['title', 'material_format', 'category', 'availability_status', 'stock_quantity', 
                   'is_free', 'unit_cost', 'is_featured', 'order_count', 'created_at']
    list_filter = ['material_format', 'category', 'availability_status', 'is_free', 'is_featured', 
                  'is_new', 'language', 'created_at']
    search_fields = ['title', 'description', 'author', 'tags', 'keywords']
    prepopulated_fields = {'slug': ('title',)}
    readonly_fields = ['view_count', 'order_count', 'created_at', 'updated_at']
    
    fieldsets = (
        ('Basic Information', {
            'fields': ('title', 'slug', 'description', 'detailed_description', 'category')
        }),
        ('Material Details', {
            'fields': ('material_format', 'target_audience', 'dimensions', 'pages', 
                      'weight_grams', 'language')
        }),
        ('Availability & Stock', {
            'fields': ('availability_status', 'stock_quantity', 'max_order_quantity', 
                      'min_order_quantity')
        }),
        ('Pricing', {
            'fields': ('is_free', 'unit_cost', 'shipping_cost')
        }),
        ('Content & Media', {
            'fields': ('preview_image_url', 'sample_pdf_url', 'related_resource')
        }),
        ('Metadata', {
            'fields': ('author', 'publisher', 'publication_date', 'isbn', 'tags', 'keywords')
        }),
        ('Publishing', {
            'fields': ('is_published', 'is_featured', 'is_new')
        }),
        ('Statistics', {
            'fields': ('view_count', 'order_count'),
            'classes': ('collapse',)
        }),
        ('Timestamps', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        })
    )
    
    actions = ['make_available', 'make_out_of_stock', 'make_featured', 'remove_featured']
    
    def make_available(self, request, queryset):
        updated = queryset.update(availability_status='available')
        self.message_user(request, f'{updated} materials were marked as available.')
    make_available.short_description = "Mark selected materials as available"
    
    def make_out_of_stock(self, request, queryset):
        updated = queryset.update(availability_status='out_of_stock', stock_quantity=0)
        self.message_user(request, f'{updated} materials were marked as out of stock.')
    make_out_of_stock.short_description = "Mark selected materials as out of stock"
    
    def make_featured(self, request, queryset):
        updated = queryset.update(is_featured=True)
        self.message_user(request, f'{updated} materials were marked as featured.')
    make_featured.short_description = "Mark selected materials as featured"
    
    def remove_featured(self, request, queryset):
        updated = queryset.update(is_featured=False)
        self.message_user(request, f'{updated} materials were removed from featured.')
    remove_featured.short_description = "Remove selected materials from featured"

@admin.register(MaterialOrder)
class MaterialOrderAdmin(admin.ModelAdmin):
    list_display = ['order_number', 'user', 'status', 'delivery_method', 'total_cost', 
                   'total_items', 'created_at', 'approved_at']
    list_filter = ['status', 'delivery_method', 'created_at', 'approved_at']
    search_fields = ['order_number', 'user__username', 'delivery_name', 'delivery_organization']
    readonly_fields = ['order_number', 'total_items', 'created_at', 'updated_at']
    inlines = [MaterialOrderItemInline]
    
    fieldsets = (
        ('Order Information', {
            'fields': ('order_number', 'user', 'status', 'delivery_method', 'tracking_number')
        }),
        ('Delivery Details', {
            'fields': ('delivery_name', 'delivery_organization', 'delivery_address_line1',
                      'delivery_address_line2', 'delivery_city', 'delivery_region',
                      'delivery_postal_code', 'delivery_phone', 'delivery_email')
        }),
        ('Order Details', {
            'fields': ('purpose', 'special_instructions', 'requested_delivery_date')
        }),
        ('Costs', {
            'fields': ('subtotal', 'shipping_cost', 'total_cost')
        }),
        ('Processing', {
            'fields': ('processed_by', 'processing_notes')
        }),
        ('Dates', {
            'fields': ('created_at', 'updated_at', 'approved_at', 'shipped_at', 'delivered_at'),
            'classes': ('collapse',)
        })
    )
    
    actions = ['approve_orders', 'mark_processing', 'mark_shipped']
    
    def approve_orders(self, request, queryset):
        from django.utils import timezone
        updated = queryset.filter(status='pending').update(
            status='approved', 
            approved_at=timezone.now(),
            processed_by=request.user
        )
        self.message_user(request, f'{updated} orders were approved.')
    approve_orders.short_description = "Approve selected pending orders"
    
    def mark_processing(self, request, queryset):
        updated = queryset.filter(status='approved').update(status='processing')
        self.message_user(request, f'{updated} orders were marked as processing.')
    mark_processing.short_description = "Mark selected orders as processing"
    
    def mark_shipped(self, request, queryset):
        from django.utils import timezone
        updated = queryset.filter(status='processing').update(
            status='shipped',
            shipped_at=timezone.now()
        )
        self.message_user(request, f'{updated} orders were marked as shipped.')
    mark_shipped.short_description = "Mark selected orders as shipped"

@admin.register(MaterialOrderItem)
class MaterialOrderItemAdmin(admin.ModelAdmin):
    list_display = ['order', 'material', 'quantity', 'unit_cost', 'total_cost']
    list_filter = ['order__status', 'material__material_format']
    search_fields = ['order__order_number', 'material__title']
    readonly_fields = ['total_cost']

@admin.register(MaterialOrderStatusHistory)
class MaterialOrderStatusHistoryAdmin(admin.ModelAdmin):
    list_display = ['order', 'previous_status', 'new_status', 'changed_by', 'created_at']
    list_filter = ['new_status', 'previous_status', 'created_at']
    search_fields = ['order__order_number', 'notes']
    readonly_fields = ['created_at']

@admin.register(MaterialWishlist)
class MaterialWishlistAdmin(admin.ModelAdmin):
    list_display = ['user', 'material', 'quantity', 'created_at']
    list_filter = ['created_at', 'material__category']
    search_fields = ['user__username', 'material__title', 'notes']
    readonly_fields = ['created_at']

# Virtual Programs Admin
from .models import VirtualProgram, ProgramRegistration, ProgramSeries, SeriesFollower, ProgramReminder

class ProgramRegistrationInline(admin.TabularInline):
    model = ProgramRegistration
    extra = 0
    readonly_fields = ['registered_at', 'joined_at', 'left_at', 'attendance_duration_minutes']
    fields = ['user', 'status', 'email_reminders', 'sms_reminders', 'rating', 'registered_at']

@admin.register(VirtualProgram)
class VirtualProgramAdmin(admin.ModelAdmin):
    list_display = ['title', 'program_type', 'category', 'series', 'start_datetime', 'status', 
                   'is_featured', 'registration_count', 'attendance_count', 'view_count']
    list_filter = ['program_type', 'category', 'series', 'status', 'is_featured', 'is_free', 
                  'access_level', 'start_datetime', 'created_at']
    search_fields = ['title', 'description', 'host_name', 'tags']
    prepopulated_fields = {'slug': ('title',)}
    readonly_fields = ['registration_count', 'attendance_count', 'view_count', 'is_upcoming', 
                      'is_live', 'is_past', 'can_register', 'spots_remaining', 'created_at', 'updated_at']
    inlines = [ProgramRegistrationInline]
    
    fieldsets = (
        ('Basic Information', {
            'fields': ('title', 'slug', 'description', 'detailed_description', 'program_type', 
                      'category', 'series')
        }),
        ('Scheduling', {
            'fields': ('start_datetime', 'end_datetime', 'timezone', 'duration_minutes', 
                      'is_recurring', 'recurrence_type', 'recurrence_end_date')
        }),
        ('Access & Registration', {
            'fields': ('access_level', 'max_participants', 'registration_required', 
                      'registration_deadline', 'spots_remaining', 'can_register')
        }),
        ('Content & Audience', {
            'fields': ('tags', 'target_audience', 'agenda', 'prerequisites', 'materials_url')
        }),
        ('Host Information', {
            'fields': ('host_name', 'host_title', 'host_bio', 'host_image_url', 'speakers')
        }),
        ('Meeting Details', {
            'fields': ('meeting_platform', 'meeting_url', 'meeting_id', 'meeting_password', 
                      'dial_in_number')
        }),
        ('Media', {
            'fields': ('featured_image_url', 'thumbnail_url', 'recording_url')
        }),
        ('Settings', {
            'fields': ('status', 'is_featured', 'is_free', 'send_reminders', 'reminder_hours')
        }),
        ('Statistics', {
            'fields': ('registration_count', 'attendance_count', 'view_count', 'is_upcoming', 
                      'is_live', 'is_past'),
            'classes': ('collapse',)
        }),
        ('Timestamps', {
            'fields': ('created_at', 'updated_at', 'published_at'),
            'classes': ('collapse',)
        })
    )
    
    actions = ['make_published', 'make_draft', 'make_featured', 'remove_featured', 'cancel_programs']
    
    def make_published(self, request, queryset):
        updated = queryset.update(status='published')
        self.message_user(request, f'{updated} programs were successfully published.')
    make_published.short_description = "Mark selected programs as published"
    
    def make_draft(self, request, queryset):
        updated = queryset.update(status='draft')
        self.message_user(request, f'{updated} programs were moved to draft.')
    make_draft.short_description = "Mark selected programs as draft"
    
    def make_featured(self, request, queryset):
        updated = queryset.update(is_featured=True)
        self.message_user(request, f'{updated} programs were marked as featured.')
    make_featured.short_description = "Mark selected programs as featured"
    
    def remove_featured(self, request, queryset):
        updated = queryset.update(is_featured=False)
        self.message_user(request, f'{updated} programs were removed from featured.')
    remove_featured.short_description = "Remove selected programs from featured"
    
    def cancel_programs(self, request, queryset):
        updated = queryset.update(status='cancelled')
        self.message_user(request, f'{updated} programs were cancelled.')
    cancel_programs.short_description = "Cancel selected programs"

@admin.register(ProgramRegistration)
class ProgramRegistrationAdmin(admin.ModelAdmin):
    list_display = ['user', 'program_title', 'program_date', 'status', 'email_reminders', 
                   'sms_reminders', 'rating', 'registered_at']
    list_filter = ['status', 'email_reminders', 'sms_reminders', 'rating', 'registered_at', 
                  'program__program_type', 'program__category']
    search_fields = ['user__username', 'program__title', 'registration_notes', 'feedback']
    readonly_fields = ['registered_at', 'updated_at', 'joined_at', 'left_at', 'attendance_duration_minutes']
    
    fieldsets = (
        ('Registration Information', {
            'fields': ('user', 'program', 'status', 'registration_notes')
        }),
        ('Preferences', {
            'fields': ('email_reminders', 'sms_reminders')
        }),
        ('Attendance', {
            'fields': ('joined_at', 'left_at', 'attendance_duration_minutes')
        }),
        ('Feedback', {
            'fields': ('rating', 'feedback')
        }),
        ('Timestamps', {
            'fields': ('registered_at', 'updated_at'),
            'classes': ('collapse',)
        })
    )
    
    def program_title(self, obj):
        return obj.program.title
    program_title.short_description = 'Program'
    
    def program_date(self, obj):
        return obj.program.start_datetime.strftime('%Y-%m-%d %H:%M')
    program_date.short_description = 'Date & Time'
    
    actions = ['mark_attended', 'mark_no_show', 'send_reminder_emails']
    
    def mark_attended(self, request, queryset):
        updated = queryset.update(status='attended')
        self.message_user(request, f'{updated} registrations were marked as attended.')
    mark_attended.short_description = "Mark selected registrations as attended"
    
    def mark_no_show(self, request, queryset):
        updated = queryset.update(status='no_show')
        self.message_user(request, f'{updated} registrations were marked as no show.')
    mark_no_show.short_description = "Mark selected registrations as no show"

@admin.register(ProgramSeries)
class ProgramSeriesAdmin(admin.ModelAdmin):
    list_display = ['title', 'category', 'host_name', 'start_date', 'end_date', 'is_featured', 
                   'program_count', 'follower_count', 'is_active']
    list_filter = ['category', 'is_active', 'is_featured', 'start_date', 'created_at']
    search_fields = ['title', 'description', 'host_name', 'host_organization']
    prepopulated_fields = {'slug': ('title',)}
    readonly_fields = ['program_count', 'follower_count', 'created_at', 'updated_at']
    
    fieldsets = (
        ('Basic Information', {
            'fields': ('title', 'slug', 'description', 'category')
        }),
        ('Host Information', {
            'fields': ('host_name', 'host_organization', 'series_image_url')
        }),
        ('Schedule', {
            'fields': ('start_date', 'end_date')
        }),
        ('Settings', {
            'fields': ('is_active', 'is_featured')
        }),
        ('Statistics', {
            'fields': ('program_count', 'follower_count'),
            'classes': ('collapse',)
        }),
        ('Timestamps', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        })
    )
    
    actions = ['make_featured', 'remove_featured', 'activate_series', 'deactivate_series']
    
    def make_featured(self, request, queryset):
        updated = queryset.update(is_featured=True)
        self.message_user(request, f'{updated} series were marked as featured.')
    make_featured.short_description = "Mark selected series as featured"
    
    def remove_featured(self, request, queryset):
        updated = queryset.update(is_featured=False)
        self.message_user(request, f'{updated} series were removed from featured.')
    remove_featured.short_description = "Remove selected series from featured"
    
    def activate_series(self, request, queryset):
        updated = queryset.update(is_active=True)
        self.message_user(request, f'{updated} series were activated.')
    activate_series.short_description = "Activate selected series"
    
    def deactivate_series(self, request, queryset):
        updated = queryset.update(is_active=False)
        self.message_user(request, f'{updated} series were deactivated.')
    deactivate_series.short_description = "Deactivate selected series"

@admin.register(SeriesFollower)
class SeriesFollowerAdmin(admin.ModelAdmin):
    list_display = ['user', 'series', 'notify_new_programs', 'created_at']
    list_filter = ['notify_new_programs', 'created_at', 'series__category']
    search_fields = ['user__username', 'series__title']
    readonly_fields = ['created_at']

@admin.register(ProgramReminder)
class ProgramReminderAdmin(admin.ModelAdmin):
    list_display = ['program_title', 'user', 'reminder_type', 'hours_before', 'scheduled_time', 
                   'status', 'sent_at']
    list_filter = ['reminder_type', 'status', 'hours_before', 'scheduled_time', 'sent_at']
    search_fields = ['program__title', 'registration__user__username']
    readonly_fields = ['sent_at', 'created_at']
    
    def program_title(self, obj):
        return obj.program.title
    program_title.short_description = 'Program'
    
    def user(self, obj):
        return obj.registration.user.username
    user.short_description = 'User'
    
    actions = ['mark_sent', 'mark_failed', 'cancel_reminders']
    
    def mark_sent(self, request, queryset):
        from django.utils import timezone
        updated = queryset.update(status='sent', sent_at=timezone.now())
        self.message_user(request, f'{updated} reminders were marked as sent.')
    mark_sent.short_description = "Mark selected reminders as sent"
    
    def mark_failed(self, request, queryset):
        updated = queryset.update(status='failed')
        self.message_user(request, f'{updated} reminders were marked as failed.')
    mark_failed.short_description = "Mark selected reminders as failed"
    
    def cancel_reminders(self, request, queryset):
        updated = queryset.update(status='cancelled')
        self.message_user(request, f'{updated} reminders were cancelled.')
    cancel_reminders.short_description = "Cancel selected reminders"

# Healthy Recipes Admin
from .models import RecipeCategory, Recipe, RecipeRating

@admin.register(RecipeCategory)
class RecipeCategoryAdmin(admin.ModelAdmin):
    list_display = ['name', 'recipe_count', 'created_at']
    search_fields = ['name', 'description']
    prepopulated_fields = {'slug': ('name',)}
    ordering = ['name']
    
    def recipe_count(self, obj):
        count = obj.recipes.filter(is_published=True).count()
        if count > 0:
            url = reverse('admin:content_recipe_changelist') + f'?category__id__exact={obj.id}'
            return format_html('<a href="{}">{} recipes</a>', url, count)
        return '0 recipes'
    recipe_count.short_description = 'Published Recipes'

@admin.register(Recipe)
class RecipeAdmin(admin.ModelAdmin):
    list_display = ['title', 'category', 'meal_type', 'difficulty', 'prep_time', 'cook_time', 
                   'servings', 'is_featured', 'is_published', 'average_rating', 'created_at']
    list_filter = ['category', 'meal_type', 'difficulty', 'is_featured', 'is_published', 'created_at']
    search_fields = ['title', 'description', 'ingredients', 'instructions', 'cancer_benefits']
    prepopulated_fields = {'slug': ('title',)}
    readonly_fields = ['total_time', 'ingredients_list', 'instructions_list', 'average_rating', 
                      'rating_count', 'created_at', 'updated_at']
    
    fieldsets = (
        ('Basic Information', {
            'fields': ('title', 'slug', 'description', 'category', 'meal_type', 'difficulty')
        }),
        ('Recipe Details', {
            'fields': ('prep_time', 'cook_time', 'total_time', 'servings')
        }),
        ('Ingredients & Instructions', {
            'fields': ('ingredients', 'ingredients_list', 'instructions', 'instructions_list')
        }),
        ('Nutritional Information', {
            'fields': ('calories_per_serving', 'protein_grams', 'carbs_grams', 'fat_grams', 'fiber_grams')
        }),
        ('Cancer Benefits & Dietary Info', {
            'fields': ('cancer_benefits', 'dietary_restrictions')
        }),
        ('Media & Source', {
            'fields': ('image_url', 'video_url', 'source')
        }),
        ('Publishing', {
            'fields': ('is_featured', 'is_published')
        }),
        ('Statistics', {
            'fields': ('average_rating', 'rating_count', 'created_at', 'updated_at'),
            'classes': ('collapse',)
        })
    )
    
    def average_rating(self, obj):
        ratings = obj.ratings.all()
        if ratings.exists():
            avg = sum(r.rating for r in ratings) / len(ratings)
            return f"{avg:.1f}/5 ({len(ratings)} ratings)"
        return "No ratings"
    average_rating.short_description = 'Average Rating'
    
    def rating_count(self, obj):
        return obj.ratings.count()
    rating_count.short_description = 'Total Ratings'
    
    actions = ['mark_featured', 'remove_featured', 'publish_recipes', 'unpublish_recipes']
    
    def mark_featured(self, request, queryset):
        updated = queryset.update(is_featured=True)
        self.message_user(request, f'{updated} recipes were marked as featured.')
    mark_featured.short_description = "Mark selected recipes as featured"
    
    def remove_featured(self, request, queryset):
        updated = queryset.update(is_featured=False)
        self.message_user(request, f'{updated} recipes were removed from featured.')
    remove_featured.short_description = "Remove selected recipes from featured"
    
    def publish_recipes(self, request, queryset):
        updated = queryset.update(is_published=True)
        self.message_user(request, f'{updated} recipes were published.')
    publish_recipes.short_description = "Publish selected recipes"
    
    def unpublish_recipes(self, request, queryset):
        updated = queryset.update(is_published=False)
        self.message_user(request, f'{updated} recipes were unpublished.')
    unpublish_recipes.short_description = "Unpublish selected recipes"

@admin.register(RecipeRating)
class RecipeRatingAdmin(admin.ModelAdmin):
    list_display = ['recipe', 'user', 'rating', 'has_comment', 'created_at']
    list_filter = ['rating', 'created_at']
    search_fields = ['recipe__title', 'user__username', 'comment']
    readonly_fields = ['created_at']
    
    def has_comment(self, obj):
        return bool(obj.comment)
    has_comment.boolean = True
    has_comment.short_description = 'Has Comment'

# Event Management Admin
from .models import EventCategory, Event, EventRegistration, EventReminder, EventView, EventWishlist

@admin.register(EventCategory)
class EventCategoryAdmin(admin.ModelAdmin):
    list_display = ['name', 'color', 'icon', 'event_count', 'is_active', 'sort_order', 'created_at']
    list_filter = ['is_active', 'color', 'created_at']
    search_fields = ['name', 'description']
    prepopulated_fields = {'slug': ('name',)}
    ordering = ['sort_order', 'name']
    
    def event_count(self, obj):
        count = obj.events.filter(status='published').count()
        if count > 0:
            url = reverse('admin:content_event_changelist') + f'?category__id__exact={obj.id}'
            return format_html('<a href="{}">{} events</a>', url, count)
        return '0 events'
    event_count.short_description = 'Published Events'

@admin.register(Event)
class EventAdmin(admin.ModelAdmin):
    list_display = ['title', 'event_type', 'category', 'start_datetime', 'location_display', 
                   'status', 'is_featured', 'registration_count', 'view_count']
    list_filter = ['event_type', 'category', 'status', 'is_featured', 'is_virtual', 
                  'access_level', 'is_free', 'start_datetime', 'created_at']
    search_fields = ['title', 'description', 'organizer_name', 'location_name', 'tags']
    prepopulated_fields = {'slug': ('title',)}
    readonly_fields = ['registration_count', 'attendance_count', 'view_count', 'spots_remaining',
                      'is_upcoming', 'is_live', 'is_past', 'can_register', 'current_cost',
                      'duration_hours', 'created_at', 'updated_at', 'published_at']
    date_hierarchy = 'start_datetime'
    
    fieldsets = (
        ('Basic Information', {
            'fields': ('title', 'slug', 'description', 'detailed_description', 'event_type', 'category')
        }),
        ('Scheduling', {
            'fields': ('start_datetime', 'end_datetime', 'timezone', 'all_day', 
                      'is_recurring', 'recurrence_type', 'recurrence_end_date', 'recurrence_count')
        }),
        ('Location', {
            'fields': ('is_virtual', 'location_name', 'location_address', 'location_city', 
                      'location_region', 'location_coordinates', 'virtual_meeting_url', 
                      'virtual_meeting_id', 'virtual_meeting_password')
        }),
        ('Registration & Access', {
            'fields': ('access_level', 'registration_required', 'registration_deadline', 
                      'max_attendees', 'min_attendees')
        }),
        ('Cost & Pricing', {
            'fields': ('is_free', 'cost', 'early_bird_cost', 'early_bird_deadline')
        }),
        ('Organizer Information', {
            'fields': ('organizer_name', 'organizer_organization', 'organizer_email', 
                      'organizer_phone', 'speakers')
        }),
        ('Content & Media', {
            'fields': ('agenda', 'requirements', 'target_audience', 'tags', 
                      'featured_image_url', 'gallery_images')
        }),
        ('External Links', {
            'fields': ('website_url', 'facebook_event_url', 'registration_url')
        }),
        ('Status & Publishing', {
            'fields': ('status', 'is_featured', 'is_cancelled', 'cancellation_reason')
        }),
        ('Notifications', {
            'fields': ('send_reminders', 'reminder_hours')
        }),
        ('Statistics', {
            'fields': ('registration_count', 'attendance_count', 'view_count', 'spots_remaining',
                      'is_upcoming', 'is_live', 'is_past', 'can_register', 'current_cost',
                      'duration_hours'),
            'classes': ('collapse',)
        }),
        ('Timestamps', {
            'fields': ('created_at', 'updated_at', 'published_at'),
            'classes': ('collapse',)
        })
    )
    
    def location_display(self, obj):
        if obj.is_virtual:
            return format_html('<span style="color: #059669;">🌐 Virtual</span>')
        elif obj.location_name:
            return format_html('<span style="color: #dc2626;">📍 {}</span>', obj.location_name)
        else:
            return format_html('<span style="color: #6b7280;">📍 TBA</span>')
    location_display.short_description = 'Location'
    
    def get_queryset(self, request):
        return super().get_queryset(request).select_related('category')

class EventRegistrationInline(admin.TabularInline):
    model = EventRegistration
    extra = 0
    readonly_fields = ['registered_at', 'updated_at', 'checked_in_at', 'checked_out_at']
    fields = ['user', 'status', 'total_attendees', 'contact_name', 'contact_email', 
             'registered_at', 'checked_in_at']

@admin.register(EventRegistration)
class EventRegistrationAdmin(admin.ModelAdmin):
    list_display = ['user', 'event', 'status', 'total_attendees', 'registered_at', 
                   'checked_in_at', 'rating']
    list_filter = ['status', 'event__category', 'event__event_type', 'registered_at', 
                  'checked_in_at', 'rating']
    search_fields = ['user__username', 'user__email', 'event__title', 'contact_name', 
                    'contact_email']
    readonly_fields = ['registered_at', 'updated_at']
    date_hierarchy = 'registered_at'
    
    fieldsets = (
        ('Registration Details', {
            'fields': ('event', 'user', 'status', 'registration_notes')
        }),
        ('Contact Information', {
            'fields': ('contact_name', 'contact_email', 'contact_phone')
        }),
        ('Attendees', {
            'fields': ('additional_attendees', 'total_attendees')
        }),
        ('Special Requirements', {
            'fields': ('dietary_requirements', 'accessibility_needs')
        }),
        ('Payment', {
            'fields': ('amount_paid', 'payment_status', 'payment_reference')
        }),
        ('Attendance', {
            'fields': ('checked_in_at', 'checked_out_at', 'attendance_notes')
        }),
        ('Feedback', {
            'fields': ('rating', 'feedback', 'would_recommend')
        }),
        ('Timestamps', {
            'fields': ('registered_at', 'updated_at'),
            'classes': ('collapse',)
        })
    )
    
    def get_queryset(self, request):
        return super().get_queryset(request).select_related('event', 'user')

@admin.register(EventWishlist)
class EventWishlistAdmin(admin.ModelAdmin):
    list_display = ['user', 'event', 'created_at']
    list_filter = ['event__category', 'event__event_type', 'created_at']
    search_fields = ['user__username', 'event__title']
    readonly_fields = ['created_at']
    
    def get_queryset(self, request):
        return super().get_queryset(request).select_related('event', 'user')

@admin.register(EventView)
class EventViewAdmin(admin.ModelAdmin):
    list_display = ['event', 'user', 'ip_address', 'created_at']
    list_filter = ['event__category', 'created_at']
    search_fields = ['event__title', 'user__username', 'ip_address']
    readonly_fields = ['created_at']
    date_hierarchy = 'created_at'
    
    def get_queryset(self, request):
        return super().get_queryset(request).select_related('event', 'user')

@admin.register(EventReminder)
class EventReminderAdmin(admin.ModelAdmin):
    list_display = ['event', 'registration', 'reminder_type', 'hours_before', 
                   'scheduled_time', 'status', 'sent_at']
    list_filter = ['reminder_type', 'status', 'hours_before', 'scheduled_time']
    search_fields = ['event__title', 'registration__user__username']
    readonly_fields = ['created_at', 'sent_at']
    date_hierarchy = 'scheduled_time'
    
    def get_queryset(self, request):
        return super().get_queryset(request).select_related('event', 'registration__user')