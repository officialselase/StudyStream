from django.contrib import admin
from django.utils.html import format_html
from django.urls import reverse
from django.utils.safestring import mark_safe
from .models import ForumCategory, ForumPost, PostLike, ForumFollow, PostReport

@admin.register(ForumCategory)
class ForumCategoryAdmin(admin.ModelAdmin):
    """
    Forum Category admin with enhanced management
    """
    list_display = [
        'name', 'colored_name', 'posts_count', 'is_active', 
        'is_featured', 'order_index', 'created_at'
    ]
    list_filter = ['is_active', 'is_featured', 'requires_approval', 'created_at']
    search_fields = ['name', 'description']
    ordering = ['order_index', 'name']
    prepopulated_fields = {'slug': ('name',)}
    
    fieldsets = (
        (None, {
            'fields': ('name', 'slug', 'description')
        }),
        ('Appearance', {
            'fields': ('color', 'icon', 'order_index')
        }),
        ('Settings', {
            'fields': ('is_active', 'is_featured', 'requires_approval')
        }),
        ('Moderation', {
            'fields': ('moderators',),
            'classes': ('collapse',)
        }),
        ('Statistics', {
            'fields': ('posts_count',),
            'classes': ('collapse',)
        }),
        ('Audit', {
            'fields': ('created_by', 'created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )
    
    readonly_fields = ['posts_count', 'created_at', 'updated_at']
    filter_horizontal = ['moderators']
    
    def colored_name(self, obj):
        """Display category name with its color"""
        return format_html(
            '<span style="color: {}; font-weight: bold;">● {}</span>',
            obj.color,
            obj.name
        )
    colored_name.short_description = 'Category'
    
    def save_model(self, request, obj, form, change):
        if not change:  # Creating new category
            obj.created_by = request.user
        super().save_model(request, obj, form, change)


@admin.register(ForumPost)
class ForumPostAdmin(admin.ModelAdmin):
    """
    Forum Post admin with moderation features
    """
    list_display = [
        'title', 'author', 'category', 'status_display', 
        'likes_count', 'replies_count', 'created_at'
    ]
    list_filter = [
        'category', 'is_approved', 'is_pinned', 'is_locked', 
        'is_sensitive', 'is_reported', 'created_at'
    ]
    search_fields = ['title', 'content', 'author__email']
    ordering = ['-created_at']
    
    fieldsets = (
        (None, {
            'fields': ('title', 'content', 'author', 'category')
        }),
        ('Settings', {
            'fields': (
                'is_anonymous', 'is_approved', 'is_pinned', 
                'is_locked', 'is_sensitive'
            )
        }),
        ('Content Warnings', {
            'fields': ('content_warnings',),
            'classes': ('collapse',)
        }),
        ('Moderation', {
            'fields': (
                'is_reported', 'moderation_notes', 'moderated_by', 'moderated_at'
            ),
            'classes': ('collapse',)
        }),
        ('Statistics', {
            'fields': ('likes_count', 'replies_count', 'views_count'),
            'classes': ('collapse',)
        }),
        ('Edit History', {
            'fields': ('edit_history', 'last_edited_by', 'last_edited_at'),
            'classes': ('collapse',)
        }),
        ('Audit', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )
    
    readonly_fields = [
        'likes_count', 'replies_count', 'views_count',
        'edit_history', 'last_edited_at', 'created_at', 'updated_at'
    ]
    
    def status_display(self, obj):
        """Display post status with icons"""
        status_icons = []
        
        if not obj.is_approved:
            status_icons.append('<span style="color: red;">⚠ Pending</span>')
        if obj.is_pinned:
            status_icons.append('<span style="color: blue;">📌 Pinned</span>')
        if obj.is_locked:
            status_icons.append('<span style="color: orange;">🔒 Locked</span>')
        if obj.is_sensitive:
            status_icons.append('<span style="color: purple;">⚠ Sensitive</span>')
        if obj.is_reported:
            status_icons.append('<span style="color: red;">🚨 Reported</span>')
        
        return format_html(' '.join(status_icons)) if status_icons else '✅ Normal'
    
    status_display.short_description = 'Status'
    
    def get_queryset(self, request):
        return super().get_queryset(request).select_related('author', 'category')


@admin.register(PostReport)
class PostReportAdmin(admin.ModelAdmin):
    """
    Post Report admin for moderation
    """
    list_display = [
        'post_title', 'reason', 'reporter', 'is_resolved', 
        'resolved_by', 'created_at'
    ]
    list_filter = ['reason', 'is_resolved', 'created_at']
    search_fields = ['post__title', 'reporter__email', 'description']
    ordering = ['-created_at']
    
    fieldsets = (
        (None, {
            'fields': ('post', 'reporter', 'reason', 'description')
        }),
        ('Resolution', {
            'fields': ('is_resolved', 'resolved_by', 'resolved_at', 'resolution_notes')
        }),
        ('Audit', {
            'fields': ('created_at',),
            'classes': ('collapse',)
        }),
    )
    
    readonly_fields = ['created_at', 'resolved_at']
    
    def post_title(self, obj):
        """Display post title with link"""
        return format_html(
            '<a href="{}">{}</a>',
            reverse('admin:forums_forumpost_change', args=[obj.post.id]),
            obj.post.title[:50] + ('...' if len(obj.post.title) > 50 else '')
        )
    post_title.short_description = 'Post'
    
    def save_model(self, request, obj, form, change):
        if obj.is_resolved and not obj.resolved_by:
            obj.resolved_by = request.user
            from django.utils import timezone
            obj.resolved_at = timezone.now()
        super().save_model(request, obj, form, change)


@admin.register(PostLike)
class PostLikeAdmin(admin.ModelAdmin):
    """
    Post Like admin (read-only for monitoring)
    """
    list_display = ['post_title', 'user', 'created_at']
    list_filter = ['created_at']
    search_fields = ['post__title', 'user__email']
    ordering = ['-created_at']
    
    def post_title(self, obj):
        return obj.post.title[:50] + ('...' if len(obj.post.title) > 50 else '')
    post_title.short_description = 'Post'
    
    def has_add_permission(self, request):
        return False
    
    def has_change_permission(self, request, obj=None):
        return False


@admin.register(ForumFollow)
class ForumFollowAdmin(admin.ModelAdmin):
    """
    Forum Follow admin (read-only for monitoring)
    """
    list_display = ['user', 'category', 'created_at']
    list_filter = ['category', 'created_at']
    search_fields = ['user__email', 'category__name']
    ordering = ['-created_at']
    
    def has_add_permission(self, request):
        return False
    
    def has_change_permission(self, request, obj=None):
        return False