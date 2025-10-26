from django.contrib import admin
from django.utils.html import format_html
from django.urls import reverse
from django.utils import timezone
from .models import Story, StoryLike, StoryComment, StoryView


@admin.register(Story)
class StoryAdmin(admin.ModelAdmin):
    list_display = [
        'title', 'author', 'story_type', 'status', 'is_featured', 
        'views_count', 'likes_count', 'created_at'
    ]
    list_filter = [
        'status', 'story_type', 'is_featured', 'is_anonymous', 
        'cancer_type', 'created_at'
    ]
    search_fields = ['title', 'content', 'author__username', 'author_name']
    readonly_fields = [
        'id', 'views_count', 'likes_count', 'shares_count', 
        'created_at', 'updated_at', 'published_at'
    ]
    
    fieldsets = (
        ('Story Information', {
            'fields': ('title', 'content', 'excerpt', 'tags')
        }),
        ('Author Information', {
            'fields': ('author', 'author_name', 'is_anonymous')
        }),
        ('Story Details', {
            'fields': ('story_type', 'cancer_type', 'diagnosis_year', 'location')
        }),
        ('Publishing', {
            'fields': ('status', 'is_featured', 'featured_until')
        }),
        ('Content Moderation', {
            'fields': ('is_sensitive', 'content_warnings', 'reviewed_by', 'reviewed_at', 'moderation_notes')
        }),
        ('Statistics', {
            'fields': ('views_count', 'likes_count', 'shares_count'),
            'classes': ('collapse',)
        }),
        ('Timestamps', {
            'fields': ('created_at', 'updated_at', 'published_at'),
            'classes': ('collapse',)
        })
    )
    
    actions = ['approve_stories', 'feature_stories', 'unfeature_stories', 'reject_stories']
    
    def approve_stories(self, request, queryset):
        """Approve selected stories"""
        updated = queryset.update(
            status='approved',
            reviewed_by=request.user,
            reviewed_at=timezone.now()
        )
        self.message_user(request, f'{updated} stories approved successfully.')
    approve_stories.short_description = "Approve selected stories"
    
    def feature_stories(self, request, queryset):
        """Feature selected stories"""
        updated = queryset.update(is_featured=True)
        self.message_user(request, f'{updated} stories featured successfully.')
    feature_stories.short_description = "Feature selected stories"
    
    def unfeature_stories(self, request, queryset):
        """Unfeature selected stories"""
        updated = queryset.update(is_featured=False, featured_until=None)
        self.message_user(request, f'{updated} stories unfeatured successfully.')
    unfeature_stories.short_description = "Unfeature selected stories"
    
    def reject_stories(self, request, queryset):
        """Reject selected stories"""
        updated = queryset.update(
            status='rejected',
            reviewed_by=request.user,
            reviewed_at=timezone.now()
        )
        self.message_user(request, f'{updated} stories rejected.')
    reject_stories.short_description = "Reject selected stories"


@admin.register(StoryComment)
class StoryCommentAdmin(admin.ModelAdmin):
    list_display = ['story', 'author', 'is_anonymous', 'is_approved', 'created_at']
    list_filter = ['is_approved', 'is_reported', 'created_at']
    search_fields = ['content', 'story__title', 'author__username']
    readonly_fields = ['created_at', 'updated_at']
    
    actions = ['approve_comments', 'reject_comments']
    
    def approve_comments(self, request, queryset):
        updated = queryset.update(is_approved=True)
        self.message_user(request, f'{updated} comments approved.')
    approve_comments.short_description = "Approve selected comments"
    
    def reject_comments(self, request, queryset):
        updated = queryset.update(is_approved=False)
        self.message_user(request, f'{updated} comments rejected.')
    reject_comments.short_description = "Reject selected comments"


@admin.register(StoryLike)
class StoryLikeAdmin(admin.ModelAdmin):
    list_display = ['story', 'user', 'created_at']
    list_filter = ['created_at']
    search_fields = ['story__title', 'user__username']
    readonly_fields = ['created_at']


@admin.register(StoryView)
class StoryViewAdmin(admin.ModelAdmin):
    list_display = ['story', 'user', 'ip_address', 'created_at']
    list_filter = ['created_at']
    search_fields = ['story__title', 'user__username', 'ip_address']
    readonly_fields = ['created_at']