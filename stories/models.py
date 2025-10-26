from django.db import models
from django.conf import settings
from django.utils import timezone
from cryptography.fernet import Fernet
import uuid

class Story(models.Model):
    """
    User stories for sharing cancer experiences
    """
    STORY_TYPES = [
        ('patient', 'Patient Story'),
        ('survivor', 'Survivor Story'),
        ('caregiver', 'Caregiver Story'),
        ('family', 'Family Member Story'),
        ('healthcare', 'Healthcare Professional Story'),
    ]
    
    STATUS_CHOICES = [
        ('draft', 'Draft'),
        ('submitted', 'Submitted'),
        ('under_review', 'Under Review'),
        ('approved', 'Approved'),
        ('published', 'Published'),
        ('rejected', 'Rejected'),
    ]
    
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    title = models.CharField(max_length=255)
    content = models.TextField()
    encrypted_content = models.TextField(blank=True)
    
    # Story metadata
    story_type = models.CharField(max_length=20, choices=STORY_TYPES)
    cancer_type = models.CharField(max_length=100, blank=True)
    diagnosis_year = models.IntegerField(null=True, blank=True)
    location = models.CharField(max_length=100, blank=True, help_text="City or region in Ghana")
    
    # Author information
    author = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='stories'
    )
    author_name = models.CharField(max_length=100, help_text="Name to display publicly")
    is_anonymous = models.BooleanField(default=False)
    
    # Publishing and moderation
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='draft')
    is_featured = models.BooleanField(default=False)
    featured_until = models.DateTimeField(null=True, blank=True)
    
    # Content flags
    is_sensitive = models.BooleanField(default=False)
    content_warnings = models.JSONField(default=list)
    
    # Moderation
    reviewed_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='reviewed_stories'
    )
    reviewed_at = models.DateTimeField(null=True, blank=True)
    moderation_notes = models.TextField(blank=True)
    
    # Engagement metrics
    views_count = models.IntegerField(default=0)
    likes_count = models.IntegerField(default=0)
    shares_count = models.IntegerField(default=0)
    
    # SEO and metadata
    excerpt = models.TextField(max_length=500, blank=True, help_text="Brief summary for previews")
    tags = models.JSONField(default=list)
    
    # Audit fields
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    published_at = models.DateTimeField(null=True, blank=True)
    
    class Meta:
        db_table = 'stories'
        verbose_name = 'Story'
        verbose_name_plural = 'Stories'
        ordering = ['-created_at']
    
    def __str__(self):
        return self.title
    
    def save(self, *args, **kwargs):
        # Auto-publish when approved
        if self.status == 'approved' and not self.published_at:
            self.status = 'published'
            self.published_at = timezone.now()
        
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
    
    def is_published(self):
        """Check if story is published"""
        return self.status == 'published'
    
    def can_be_viewed_by(self, user):
        """Check if user can view this story"""
        if self.status == 'published':
            return True
        if user and user.is_authenticated:
            if user == self.author or user.is_staff:
                return True
        return False


class StoryLike(models.Model):
    """
    Story likes/reactions
    """
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='story_likes'
    )
    story = models.ForeignKey(
        Story,
        on_delete=models.CASCADE,
        related_name='likes'
    )
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'story_likes'
        unique_together = ['user', 'story']
        verbose_name = 'Story Like'
        verbose_name_plural = 'Story Likes'


class StoryComment(models.Model):
    """
    Comments on stories
    """
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    story = models.ForeignKey(
        Story,
        on_delete=models.CASCADE,
        related_name='comments'
    )
    author = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='story_comments'
    )
    content = models.TextField()
    is_anonymous = models.BooleanField(default=False)
    
    # Moderation
    is_approved = models.BooleanField(default=True)
    is_reported = models.BooleanField(default=False)
    
    # Audit fields
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'story_comments'
        verbose_name = 'Story Comment'
        verbose_name_plural = 'Story Comments'
        ordering = ['created_at']
    
    def __str__(self):
        return f"Comment on {self.story.title}"


class StoryView(models.Model):
    """
    Track story views for analytics
    """
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    story = models.ForeignKey(
        Story,
        on_delete=models.CASCADE,
        related_name='story_views'
    )
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='story_views'
    )
    ip_address = models.GenericIPAddressField()
    user_agent = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'story_views'
        verbose_name = 'Story View'
        verbose_name_plural = 'Story Views'