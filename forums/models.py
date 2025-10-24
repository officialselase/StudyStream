from django.db import models
from django.conf import settings
from django.utils import timezone
from cryptography.fernet import Fernet
import uuid

class ForumCategory(models.Model):
    """
    Forum categories for organizing discussions
    """
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    name = models.CharField(max_length=100)
    description = models.TextField()
    slug = models.SlugField(unique=True)
    color = models.CharField(max_length=7, default='#3B82F6')  # Hex color
    icon = models.CharField(max_length=50, blank=True)
    
    # Ordering and visibility
    order_index = models.IntegerField(default=0)
    is_active = models.BooleanField(default=True)
    is_featured = models.BooleanField(default=False)
    
    # Moderation settings
    requires_approval = models.BooleanField(default=False)
    moderators = models.ManyToManyField(
        settings.AUTH_USER_MODEL,
        related_name='moderated_categories',
        blank=True
    )
    
    # Statistics
    posts_count = models.IntegerField(default=0)
    
    # Audit fields
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        related_name='created_categories'
    )
    
    class Meta:
        db_table = 'forum_categories'
        verbose_name = 'Forum Category'
        verbose_name_plural = 'Forum Categories'
        ordering = ['order_index', 'name']
    
    def __str__(self):
        return self.name


class ForumPost(models.Model):
    """
    Forum posts with encryption support for sensitive content
    """
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    title = models.CharField(max_length=255)
    content = models.TextField()
    encrypted_content = models.TextField(blank=True)
    
    # Relationships
    author = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='forum_posts'
    )
    category = models.ForeignKey(
        ForumCategory,
        on_delete=models.CASCADE,
        related_name='posts'
    )
    parent_post = models.ForeignKey(
        'self',
        on_delete=models.CASCADE,
        null=True,
        blank=True,
        related_name='replies'
    )
    
    # Content metadata
    is_anonymous = models.BooleanField(default=False)
    is_pinned = models.BooleanField(default=False)
    is_locked = models.BooleanField(default=False)
    is_approved = models.BooleanField(default=True)
    
    # Engagement metrics
    likes_count = models.IntegerField(default=0)
    replies_count = models.IntegerField(default=0)
    views_count = models.IntegerField(default=0)
    
    # Content flags
    is_sensitive = models.BooleanField(default=False)
    content_warnings = models.JSONField(default=list)
    
    # Moderation
    is_reported = models.BooleanField(default=False)
    moderation_notes = models.TextField(blank=True)
    moderated_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='moderated_posts'
    )
    moderated_at = models.DateTimeField(null=True, blank=True)
    
    # Edit history
    edit_history = models.JSONField(default=list)
    last_edited_at = models.DateTimeField(null=True, blank=True)
    last_edited_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='edited_posts'
    )
    
    # Audit fields
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'forum_posts'
        verbose_name = 'Forum Post'
        verbose_name_plural = 'Forum Posts'
        ordering = ['-created_at']
    
    def __str__(self):
        return self.title
    
    def save(self, *args, **kwargs):
        # Encrypt sensitive content if flagged
        if self.is_sensitive and self.content and not self.encrypted_content:
            self.encrypted_content = self.encrypt_content(self.content)
        super().save(*args, **kwargs)
    
    def encrypt_content(self, content):
        """Encrypt sensitive content"""
        fernet = Fernet(settings.ENCRYPTION_KEY.encode())
        return fernet.encrypt(content.encode()).decode()
    
    def decrypt_content(self):
        """Decrypt sensitive content"""
        if self.encrypted_content:
            fernet = Fernet(settings.ENCRYPTION_KEY.encode())
            return fernet.decrypt(self.encrypted_content.encode()).decode()
        return self.content
    
    def get_content(self):
        """Get content (decrypted if necessary)"""
        return self.decrypt_content() if self.is_sensitive else self.content


class PostLike(models.Model):
    """
    Post likes/reactions
    """
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='post_likes'
    )
    post = models.ForeignKey(
        ForumPost,
        on_delete=models.CASCADE,
        related_name='likes'
    )
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'post_likes'
        unique_together = ['user', 'post']
        verbose_name = 'Post Like'
        verbose_name_plural = 'Post Likes'


class ForumFollow(models.Model):
    """
    User following forum categories
    """
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='forum_follows'
    )
    category = models.ForeignKey(
        ForumCategory,
        on_delete=models.CASCADE,
        related_name='followers'
    )
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'forum_follows'
        unique_together = ['user', 'category']
        verbose_name = 'Forum Follow'
        verbose_name_plural = 'Forum Follows'


class PostReport(models.Model):
    """
    Content reporting system
    """
    REPORT_REASONS = [
        ('spam', 'Spam'),
        ('harassment', 'Harassment'),
        ('inappropriate', 'Inappropriate Content'),
        ('misinformation', 'Misinformation'),
        ('other', 'Other'),
    ]
    
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    post = models.ForeignKey(
        ForumPost,
        on_delete=models.CASCADE,
        related_name='reports'
    )
    reporter = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='submitted_reports'
    )
    reason = models.CharField(max_length=20, choices=REPORT_REASONS)
    description = models.TextField(blank=True)
    
    # Resolution
    is_resolved = models.BooleanField(default=False)
    resolved_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='resolved_reports'
    )
    resolved_at = models.DateTimeField(null=True, blank=True)
    resolution_notes = models.TextField(blank=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'post_reports'
        verbose_name = 'Post Report'
        verbose_name_plural = 'Post Reports'
        ordering = ['-created_at']