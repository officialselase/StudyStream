from django.db import models
from django.contrib.auth import get_user_model
from django.utils import timezone

User = get_user_model()

class ResourceCategory(models.Model):
    """Categories for organizing educational resources"""
    name = models.CharField(max_length=100, unique=True)
    description = models.TextField(blank=True)
    slug = models.SlugField(unique=True)
    parent = models.ForeignKey('self', on_delete=models.CASCADE, null=True, blank=True, related_name='subcategories')
    icon = models.CharField(max_length=50, blank=True, help_text="Icon class name")
    color = models.CharField(max_length=20, default='blue', help_text="Color theme for category")
    sort_order = models.IntegerField(default=0)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name_plural = "Resource Categories"
        ordering = ['sort_order', 'name']

    def __str__(self):
        return self.name

    @property
    def full_path(self):
        """Get the full category path for nested categories"""
        if self.parent:
            return f"{self.parent.full_path} > {self.name}"
        return self.name

class EducationalResource(models.Model):
    """Educational content and resources for cancer support"""
    
    RESOURCE_TYPES = [
        ('article', 'Article'),
        ('guide', 'Guide'),
        ('factsheet', 'Fact Sheet'),
        ('video', 'Video'),
        ('infographic', 'Infographic'),
        ('checklist', 'Checklist'),
        ('worksheet', 'Worksheet'),
        ('external_link', 'External Link'),
    ]
    
    AUDIENCE_TYPES = [
        ('patients', 'Patients'),
        ('survivors', 'Survivors'),
        ('caregivers', 'Caregivers'),
        ('families', 'Families'),
        ('healthcare_providers', 'Healthcare Providers'),
        ('general', 'General Public'),
    ]
    
    DIFFICULTY_LEVELS = [
        ('beginner', 'Beginner'),
        ('intermediate', 'Intermediate'),
        ('advanced', 'Advanced'),
    ]

    title = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    description = models.TextField(help_text="Brief description of the resource")
    content = models.TextField(blank=True, help_text="Full content for articles/guides")
    resource_type = models.CharField(max_length=20, choices=RESOURCE_TYPES, default='article')
    category = models.ForeignKey(ResourceCategory, on_delete=models.CASCADE, related_name='resources')
    
    # Audience and difficulty
    target_audience = models.JSONField(default=list, help_text="List of target audiences")
    difficulty_level = models.CharField(max_length=20, choices=DIFFICULTY_LEVELS, default='beginner')
    
    # Content metadata
    author = models.CharField(max_length=100, blank=True)
    reviewed_by = models.CharField(max_length=100, blank=True)
    medical_disclaimer = models.TextField(default="This information is for educational purposes only and should not replace professional medical advice.")
    
    # External resources
    external_url = models.URLField(blank=True, help_text="For external links")
    video_url = models.URLField(blank=True, help_text="YouTube or other video URL")
    download_url = models.URLField(blank=True, help_text="Direct download link for PDFs, etc.")
    
    # Tags and search
    tags = models.JSONField(default=list, help_text="Tags for search and categorization")
    keywords = models.TextField(blank=True, help_text="Keywords for search optimization")
    
    # Publishing and status
    is_published = models.BooleanField(default=False)
    is_featured = models.BooleanField(default=False)
    published_at = models.DateTimeField(null=True, blank=True)
    last_reviewed = models.DateTimeField(null=True, blank=True)
    
    # Engagement metrics
    view_count = models.IntegerField(default=0)
    like_count = models.IntegerField(default=0)
    download_count = models.IntegerField(default=0)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-is_featured', '-published_at', '-created_at']

    def __str__(self):
        return self.title

    def save(self, *args, **kwargs):
        if self.is_published and not self.published_at:
            self.published_at = timezone.now()
        super().save(*args, **kwargs)

    @property
    def reading_time(self):
        """Estimate reading time based on content length"""
        if not self.content:
            return 0
        word_count = len(self.content.split())
        return max(1, word_count // 200)  # Assume 200 words per minute

class ResourceLike(models.Model):
    """Track user likes for resources"""
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    resource = models.ForeignKey(EducationalResource, on_delete=models.CASCADE, related_name='likes')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ['user', 'resource']

class ResourceView(models.Model):
    """Track resource views for analytics"""
    resource = models.ForeignKey(EducationalResource, on_delete=models.CASCADE, related_name='views')
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, blank=True)
    ip_address = models.GenericIPAddressField()
    user_agent = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

class ResourceBookmark(models.Model):
    """Allow users to bookmark resources"""
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    resource = models.ForeignKey(EducationalResource, on_delete=models.CASCADE, related_name='bookmarks')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ['user', 'resource']
        ordering = ['-created_at']

class ResourceFeedback(models.Model):
    """Collect user feedback on resources"""
    
    RATING_CHOICES = [
        (1, '1 - Not Helpful'),
        (2, '2 - Somewhat Helpful'),
        (3, '3 - Helpful'),
        (4, '4 - Very Helpful'),
        (5, '5 - Extremely Helpful'),
    ]

    resource = models.ForeignKey(EducationalResource, on_delete=models.CASCADE, related_name='feedback')
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, blank=True)
    rating = models.IntegerField(choices=RATING_CHOICES)
    comment = models.TextField(blank=True)
    is_anonymous = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

class ClinicalTrial(models.Model):
    """Clinical trials information and finder"""
    
    TRIAL_STATUS_CHOICES = [
        ('recruiting', 'Recruiting'),
        ('active', 'Active, not recruiting'),
        ('completed', 'Completed'),
        ('suspended', 'Suspended'),
        ('terminated', 'Terminated'),
        ('withdrawn', 'Withdrawn'),
        ('unknown', 'Unknown status'),
    ]
    
    PHASE_CHOICES = [
        ('early_phase_1', 'Early Phase 1'),
        ('phase_1', 'Phase 1'),
        ('phase_1_2', 'Phase 1/Phase 2'),
        ('phase_2', 'Phase 2'),
        ('phase_2_3', 'Phase 2/Phase 3'),
        ('phase_3', 'Phase 3'),
        ('phase_4', 'Phase 4'),
        ('not_applicable', 'Not Applicable'),
    ]
    
    STUDY_TYPE_CHOICES = [
        ('interventional', 'Interventional'),
        ('observational', 'Observational'),
        ('expanded_access', 'Expanded Access'),
    ]

    # Basic trial information
    title = models.CharField(max_length=500)
    brief_title = models.CharField(max_length=300, blank=True)
    official_title = models.TextField(blank=True)
    nct_id = models.CharField(max_length=20, unique=True, help_text="ClinicalTrials.gov NCT ID")
    
    # Trial details
    brief_summary = models.TextField()
    detailed_description = models.TextField(blank=True)
    primary_purpose = models.CharField(max_length=100, blank=True)
    study_type = models.CharField(max_length=20, choices=STUDY_TYPE_CHOICES, default='interventional')
    phase = models.CharField(max_length=20, choices=PHASE_CHOICES, blank=True)
    
    # Status and dates
    overall_status = models.CharField(max_length=20, choices=TRIAL_STATUS_CHOICES, default='recruiting')
    start_date = models.DateField(null=True, blank=True)
    completion_date = models.DateField(null=True, blank=True)
    last_update_date = models.DateField(null=True, blank=True)
    
    # Conditions and interventions
    conditions = models.JSONField(default=list, help_text="List of medical conditions")
    interventions = models.JSONField(default=list, help_text="List of interventions/treatments")
    keywords = models.JSONField(default=list, help_text="Keywords for search")
    
    # Eligibility
    minimum_age = models.CharField(max_length=20, blank=True)
    maximum_age = models.CharField(max_length=20, blank=True)
    gender = models.CharField(max_length=20, default='All')
    healthy_volunteers = models.BooleanField(default=False)
    eligibility_criteria = models.TextField(blank=True)
    
    # Contact and location information
    contact_name = models.CharField(max_length=200, blank=True)
    contact_phone = models.CharField(max_length=50, blank=True)
    contact_email = models.EmailField(blank=True)
    locations = models.JSONField(default=list, help_text="List of study locations")
    
    # Sponsor and collaborators
    lead_sponsor = models.CharField(max_length=200, blank=True)
    collaborators = models.JSONField(default=list, help_text="List of collaborating organizations")
    
    # External links
    clinicaltrials_gov_url = models.URLField(blank=True)
    study_website = models.URLField(blank=True)
    
    # Ghana-specific information
    is_available_in_ghana = models.BooleanField(default=False)
    ghana_locations = models.JSONField(default=list, help_text="Ghana-specific locations")
    ghana_contact_info = models.TextField(blank=True)
    
    # Metadata
    is_featured = models.BooleanField(default=False)
    view_count = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-is_featured', '-start_date', '-created_at']

    def __str__(self):
        return f"{self.nct_id}: {self.brief_title or self.title}"

    @property
    def is_recruiting(self):
        return self.overall_status == 'recruiting'

    @property
    def is_active(self):
        return self.overall_status in ['recruiting', 'active']

class TrialInterest(models.Model):
    """Track user interest in clinical trials"""
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    trial = models.ForeignKey(ClinicalTrial, on_delete=models.CASCADE, related_name='interested_users')
    notes = models.TextField(blank=True, help_text="User's notes about this trial")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ['user', 'trial']
        ordering = ['-created_at']

class TrialView(models.Model):
    """Track trial views for analytics"""
    trial = models.ForeignKey(ClinicalTrial, on_delete=models.CASCADE, related_name='views')
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, blank=True)
    ip_address = models.GenericIPAddressField()
    user_agent = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

# Learning Portal Models
class LearningCourse(models.Model):
    """Educational courses for the learning portal"""
    
    COURSE_LEVELS = [
        ('beginner', 'Beginner'),
        ('intermediate', 'Intermediate'),
        ('advanced', 'Advanced'),
        ('professional', 'Professional'),
    ]
    
    COURSE_STATUS = [
        ('draft', 'Draft'),
        ('published', 'Published'),
        ('archived', 'Archived'),
    ]

    title = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    description = models.TextField()
    detailed_description = models.TextField(blank=True)
    
    # Course metadata
    level = models.CharField(max_length=20, choices=COURSE_LEVELS, default='beginner')
    duration_hours = models.IntegerField(help_text="Estimated course duration in hours")
    category = models.ForeignKey(ResourceCategory, on_delete=models.CASCADE, related_name='courses')
    
    # Content
    learning_objectives = models.JSONField(default=list, help_text="List of learning objectives")
    prerequisites = models.JSONField(default=list, help_text="List of prerequisites")
    target_audience = models.JSONField(default=list, help_text="Target audience types")
    
    # Media
    thumbnail_url = models.URLField(blank=True, help_text="Course thumbnail image")
    intro_video_url = models.URLField(blank=True, help_text="Course introduction video")
    
    # Instructor information
    instructor_name = models.CharField(max_length=100, blank=True)
    instructor_bio = models.TextField(blank=True)
    instructor_credentials = models.CharField(max_length=200, blank=True)
    
    # Publishing
    status = models.CharField(max_length=20, choices=COURSE_STATUS, default='draft')
    is_featured = models.BooleanField(default=False)
    is_free = models.BooleanField(default=True)
    
    # Engagement metrics
    enrollment_count = models.IntegerField(default=0)
    completion_count = models.IntegerField(default=0)
    average_rating = models.DecimalField(max_digits=3, decimal_places=2, default=0.0)
    
    # Timestamps
    published_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-is_featured', '-published_at', '-created_at']

    def __str__(self):
        return self.title

    @property
    def completion_rate(self):
        if self.enrollment_count == 0:
            return 0
        return round((self.completion_count / self.enrollment_count) * 100, 1)

class CourseModule(models.Model):
    """Modules within a course"""
    course = models.ForeignKey(LearningCourse, on_delete=models.CASCADE, related_name='modules')
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    sort_order = models.IntegerField(default=0)
    duration_minutes = models.IntegerField(help_text="Module duration in minutes")
    is_published = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['sort_order', 'created_at']
        unique_together = ['course', 'sort_order']

    def __str__(self):
        return f"{self.course.title} - {self.title}"

class CourseLessson(models.Model):
    """Individual lessons within a module"""
    
    LESSON_TYPES = [
        ('video', 'Video'),
        ('reading', 'Reading Material'),
        ('interactive', 'Interactive Content'),
        ('quiz', 'Quiz'),
        ('assignment', 'Assignment'),
        ('discussion', 'Discussion'),
    ]

    module = models.ForeignKey(CourseModule, on_delete=models.CASCADE, related_name='lessons')
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    lesson_type = models.CharField(max_length=20, choices=LESSON_TYPES, default='reading')
    sort_order = models.IntegerField(default=0)
    
    # Content
    content = models.TextField(blank=True, help_text="Text content for reading lessons")
    video_url = models.URLField(blank=True, help_text="Video URL for video lessons")
    external_url = models.URLField(blank=True, help_text="External resource URL")
    downloadable_materials = models.JSONField(default=list, help_text="List of downloadable materials")
    
    # Settings
    duration_minutes = models.IntegerField(help_text="Lesson duration in minutes")
    is_required = models.BooleanField(default=True)
    is_published = models.BooleanField(default=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['sort_order', 'created_at']
        unique_together = ['module', 'sort_order']

    def __str__(self):
        return f"{self.module.title} - {self.title}"

class CourseEnrollment(models.Model):
    """Track user enrollments in courses"""
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    course = models.ForeignKey(LearningCourse, on_delete=models.CASCADE, related_name='enrollments')
    enrolled_at = models.DateTimeField(auto_now_add=True)
    started_at = models.DateTimeField(null=True, blank=True)
    completed_at = models.DateTimeField(null=True, blank=True)
    progress_percentage = models.IntegerField(default=0)
    last_accessed_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        unique_together = ['user', 'course']
        ordering = ['-enrolled_at']

    def __str__(self):
        return f"{self.user.username} - {self.course.title}"

    @property
    def is_completed(self):
        return self.completed_at is not None

    @property
    def is_started(self):
        return self.started_at is not None

class LessonProgress(models.Model):
    """Track user progress through individual lessons"""
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    lesson = models.ForeignKey(CourseLessson, on_delete=models.CASCADE, related_name='progress_records')
    enrollment = models.ForeignKey(CourseEnrollment, on_delete=models.CASCADE, related_name='lesson_progress')
    
    is_completed = models.BooleanField(default=False)
    completion_percentage = models.IntegerField(default=0)
    time_spent_minutes = models.IntegerField(default=0)
    
    started_at = models.DateTimeField(null=True, blank=True)
    completed_at = models.DateTimeField(null=True, blank=True)
    last_accessed_at = models.DateTimeField(auto_now=True)

    class Meta:
        unique_together = ['user', 'lesson']
        ordering = ['-last_accessed_at']

    def __str__(self):
        return f"{self.user.username} - {self.lesson.title}"

class CourseRating(models.Model):
    """User ratings and reviews for courses"""
    
    RATING_CHOICES = [
        (1, '1 - Poor'),
        (2, '2 - Fair'),
        (3, '3 - Good'),
        (4, '4 - Very Good'),
        (5, '5 - Excellent'),
    ]

    user = models.ForeignKey(User, on_delete=models.CASCADE)
    course = models.ForeignKey(LearningCourse, on_delete=models.CASCADE, related_name='ratings')
    rating = models.IntegerField(choices=RATING_CHOICES)
    review = models.TextField(blank=True)
    is_anonymous = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        unique_together = ['user', 'course']
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.user.username} - {self.course.title} ({self.rating}/5)"

class LearningMaterial(models.Model):
    """Downloadable learning materials and resources"""
    
    MATERIAL_TYPES = [
        ('pdf', 'PDF Document'),
        ('worksheet', 'Worksheet'),
        ('checklist', 'Checklist'),
        ('infographic', 'Infographic'),
        ('presentation', 'Presentation'),
        ('audio', 'Audio File'),
        ('video', 'Video File'),
        ('interactive', 'Interactive Tool'),
    ]

    title = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    description = models.TextField()
    material_type = models.CharField(max_length=20, choices=MATERIAL_TYPES, default='pdf')
    
    # Categorization
    category = models.ForeignKey(ResourceCategory, on_delete=models.CASCADE, related_name='learning_materials')
    course = models.ForeignKey(LearningCourse, on_delete=models.CASCADE, null=True, blank=True, related_name='materials')
    tags = models.JSONField(default=list, help_text="Tags for categorization")
    
    # Content
    file_url = models.URLField(blank=True, help_text="Direct download URL")
    external_url = models.URLField(blank=True, help_text="External resource URL")
    preview_image_url = models.URLField(blank=True, help_text="Preview image")
    
    # Metadata
    file_size_mb = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    language = models.CharField(max_length=10, default='en')
    target_audience = models.JSONField(default=list, help_text="Target audience types")
    
    # Publishing
    is_published = models.BooleanField(default=True)
    is_featured = models.BooleanField(default=False)
    requires_enrollment = models.BooleanField(default=False, help_text="Requires course enrollment to access")
    
    # Engagement
    download_count = models.IntegerField(default=0)
    view_count = models.IntegerField(default=0)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-is_featured', '-created_at']

    def __str__(self):
        return self.title

class MaterialDownload(models.Model):
    """Track material downloads"""
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, blank=True)
    material = models.ForeignKey(LearningMaterial, on_delete=models.CASCADE, related_name='downloads')
    ip_address = models.GenericIPAddressField()
    user_agent = models.TextField(blank=True)
    downloaded_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-downloaded_at']

# Educational Materials Ordering System
class OrderableMaterial(models.Model):
    """Physical educational materials that can be ordered"""
    
    MATERIAL_FORMATS = [
        ('print', 'Print Material'),
        ('booklet', 'Booklet'),
        ('brochure', 'Brochure'),
        ('poster', 'Poster'),
        ('flyer', 'Flyer'),
        ('card', 'Information Card'),
        ('kit', 'Educational Kit'),
        ('dvd', 'DVD/CD'),
        ('usb', 'USB Drive'),
        ('other', 'Other'),
    ]
    
    AVAILABILITY_STATUS = [
        ('available', 'Available'),
        ('limited', 'Limited Stock'),
        ('out_of_stock', 'Out of Stock'),
        ('discontinued', 'Discontinued'),
        ('coming_soon', 'Coming Soon'),
    ]

    title = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    description = models.TextField()
    detailed_description = models.TextField(blank=True)
    
    # Material details
    material_format = models.CharField(max_length=20, choices=MATERIAL_FORMATS, default='print')
    category = models.ForeignKey(ResourceCategory, on_delete=models.CASCADE, related_name='orderable_materials')
    target_audience = models.JSONField(default=list, help_text="Target audience types")
    
    # Physical properties
    dimensions = models.CharField(max_length=100, blank=True, help_text="e.g., 8.5x11 inches, A4")
    pages = models.IntegerField(null=True, blank=True, help_text="Number of pages for booklets")
    weight_grams = models.DecimalField(max_digits=8, decimal_places=2, null=True, blank=True)
    language = models.CharField(max_length=10, default='en')
    
    # Availability and ordering
    availability_status = models.CharField(max_length=20, choices=AVAILABILITY_STATUS, default='available')
    stock_quantity = models.IntegerField(default=0, help_text="Current stock quantity")
    max_order_quantity = models.IntegerField(default=10, help_text="Maximum quantity per order")
    min_order_quantity = models.IntegerField(default=1, help_text="Minimum quantity per order")
    
    # Pricing (if applicable)
    is_free = models.BooleanField(default=True)
    unit_cost = models.DecimalField(max_digits=10, decimal_places=2, default=0.00, help_text="Cost per unit in GHS")
    shipping_cost = models.DecimalField(max_digits=10, decimal_places=2, default=0.00, help_text="Shipping cost in GHS")
    
    # Content and media
    preview_image_url = models.URLField(blank=True, help_text="Preview image of the material")
    sample_pdf_url = models.URLField(blank=True, help_text="Sample PDF for preview")
    related_resource = models.ForeignKey(EducationalResource, on_delete=models.SET_NULL, null=True, blank=True, 
                                       help_text="Related digital resource")
    
    # Metadata
    author = models.CharField(max_length=100, blank=True)
    publisher = models.CharField(max_length=100, blank=True)
    publication_date = models.DateField(null=True, blank=True)
    isbn = models.CharField(max_length=20, blank=True, help_text="ISBN for books")
    
    # Tags and search
    tags = models.JSONField(default=list, help_text="Tags for categorization")
    keywords = models.TextField(blank=True, help_text="Keywords for search")
    
    # Publishing and features
    is_published = models.BooleanField(default=True)
    is_featured = models.BooleanField(default=False)
    is_new = models.BooleanField(default=False, help_text="Mark as new material")
    
    # Engagement metrics
    view_count = models.IntegerField(default=0)
    order_count = models.IntegerField(default=0)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-is_featured', '-is_new', '-created_at']

    def __str__(self):
        return self.title

    @property
    def is_available(self):
        return self.availability_status == 'available' and self.stock_quantity > 0

    @property
    def total_cost(self):
        """Calculate total cost including shipping"""
        return self.unit_cost + self.shipping_cost

class MaterialOrder(models.Model):
    """Orders for educational materials"""
    
    ORDER_STATUS = [
        ('pending', 'Pending Review'),
        ('approved', 'Approved'),
        ('processing', 'Processing'),
        ('shipped', 'Shipped'),
        ('delivered', 'Delivered'),
        ('cancelled', 'Cancelled'),
        ('rejected', 'Rejected'),
    ]
    
    DELIVERY_METHODS = [
        ('pickup', 'Pickup'),
        ('mail', 'Mail Delivery'),
        ('courier', 'Courier Service'),
        ('bulk_delivery', 'Bulk Delivery'),
    ]

    # Order identification
    order_number = models.CharField(max_length=20, unique=True)
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='material_orders')
    
    # Order status and tracking
    status = models.CharField(max_length=20, choices=ORDER_STATUS, default='pending')
    delivery_method = models.CharField(max_length=20, choices=DELIVERY_METHODS, default='mail')
    tracking_number = models.CharField(max_length=100, blank=True)
    
    # Delivery information
    delivery_name = models.CharField(max_length=100, help_text="Recipient name")
    delivery_organization = models.CharField(max_length=200, blank=True, help_text="Organization name")
    delivery_address_line1 = models.CharField(max_length=200)
    delivery_address_line2 = models.CharField(max_length=200, blank=True)
    delivery_city = models.CharField(max_length=100)
    delivery_region = models.CharField(max_length=100, help_text="Ghana region")
    delivery_postal_code = models.CharField(max_length=20, blank=True)
    delivery_phone = models.CharField(max_length=20)
    delivery_email = models.EmailField(blank=True)
    
    # Order details
    purpose = models.TextField(help_text="Purpose for requesting materials")
    special_instructions = models.TextField(blank=True, help_text="Special delivery instructions")
    
    # Costs
    subtotal = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    shipping_cost = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    total_cost = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    
    # Processing information
    processed_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, 
                                   related_name='processed_orders')
    processing_notes = models.TextField(blank=True, help_text="Internal processing notes")
    
    # Important dates
    requested_delivery_date = models.DateField(null=True, blank=True)
    approved_at = models.DateTimeField(null=True, blank=True)
    shipped_at = models.DateTimeField(null=True, blank=True)
    delivered_at = models.DateTimeField(null=True, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"Order {self.order_number} - {self.user.username}"

    def save(self, *args, **kwargs):
        if not self.order_number:
            # Generate order number
            import uuid
            self.order_number = f"ORD-{uuid.uuid4().hex[:8].upper()}"
        super().save(*args, **kwargs)

    @property
    def total_items(self):
        return sum(item.quantity for item in self.items.all())

    @property
    def can_be_cancelled(self):
        return self.status in ['pending', 'approved']

class MaterialOrderItem(models.Model):
    """Individual items in a material order"""
    
    order = models.ForeignKey(MaterialOrder, on_delete=models.CASCADE, related_name='items')
    material = models.ForeignKey(OrderableMaterial, on_delete=models.CASCADE)
    quantity = models.IntegerField(default=1)
    unit_cost = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    total_cost = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    
    # Item-specific notes
    notes = models.TextField(blank=True, help_text="Special notes for this item")
    
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ['order', 'material']

    def __str__(self):
        return f"{self.quantity}x {self.material.title}"

    def save(self, *args, **kwargs):
        # Calculate total cost
        self.total_cost = self.quantity * self.unit_cost
        super().save(*args, **kwargs)

class MaterialOrderStatusHistory(models.Model):
    """Track status changes for material orders"""
    
    order = models.ForeignKey(MaterialOrder, on_delete=models.CASCADE, related_name='status_history')
    previous_status = models.CharField(max_length=20, blank=True)
    new_status = models.CharField(max_length=20)
    changed_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True)
    notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"Order {self.order.order_number}: {self.previous_status} → {self.new_status}"

class MaterialWishlist(models.Model):
    """User wishlist for materials they want to order later"""
    
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    material = models.ForeignKey(OrderableMaterial, on_delete=models.CASCADE, related_name='wishlisted_by')
    quantity = models.IntegerField(default=1)
    notes = models.TextField(blank=True, help_text="Personal notes about this material")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ['user', 'material']
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.user.username} - {self.material.title}"

# Virtual Programs Models
class VirtualProgram(models.Model):
    """Virtual programs including events, webinars, and support groups"""
    
    PROGRAM_TYPES = [
        ('webinar', 'Webinar'),
        ('support_group', 'Support Group'),
        ('workshop', 'Workshop'),
        ('conference', 'Conference'),
        ('seminar', 'Seminar'),
        ('panel_discussion', 'Panel Discussion'),
        ('q_and_a', 'Q&A Session'),
        ('meditation', 'Meditation/Wellness'),
        ('educational', 'Educational Session'),
        ('social', 'Social Event'),
    ]
    
    PROGRAM_STATUS = [
        ('draft', 'Draft'),
        ('published', 'Published'),
        ('cancelled', 'Cancelled'),
        ('completed', 'Completed'),
    ]
    
    RECURRENCE_TYPES = [
        ('none', 'One-time Event'),
        ('daily', 'Daily'),
        ('weekly', 'Weekly'),
        ('biweekly', 'Bi-weekly'),
        ('monthly', 'Monthly'),
        ('quarterly', 'Quarterly'),
    ]
    
    ACCESS_LEVELS = [
        ('public', 'Public - Anyone can join'),
        ('registered', 'Registered Users Only'),
        ('members', 'Members Only'),
        ('invitation', 'Invitation Only'),
    ]

    # Basic information
    title = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    description = models.TextField()
    detailed_description = models.TextField(blank=True)
    program_type = models.CharField(max_length=20, choices=PROGRAM_TYPES, default='webinar')
    
    # Scheduling
    start_datetime = models.DateTimeField()
    end_datetime = models.DateTimeField()
    timezone = models.CharField(max_length=50, default='Africa/Accra', help_text="Timezone for the event")
    duration_minutes = models.IntegerField(help_text="Expected duration in minutes")
    
    # Recurrence
    is_recurring = models.BooleanField(default=False)
    recurrence_type = models.CharField(max_length=20, choices=RECURRENCE_TYPES, default='none')
    recurrence_end_date = models.DateField(null=True, blank=True, help_text="When recurring events should stop")
    
    # Access and registration
    access_level = models.CharField(max_length=20, choices=ACCESS_LEVELS, default='public')
    max_participants = models.IntegerField(null=True, blank=True, help_text="Maximum number of participants (leave blank for unlimited)")
    registration_required = models.BooleanField(default=True)
    registration_deadline = models.DateTimeField(null=True, blank=True)
    
    # Content and media
    category = models.ForeignKey(ResourceCategory, on_delete=models.CASCADE, related_name='virtual_programs')
    tags = models.JSONField(default=list, help_text="Tags for categorization")
    target_audience = models.JSONField(default=list, help_text="Target audience types")
    
    # Host information
    host_name = models.CharField(max_length=100)
    host_title = models.CharField(max_length=200, blank=True)
    host_bio = models.TextField(blank=True)
    host_image_url = models.URLField(blank=True)
    
    # Additional speakers/facilitators
    speakers = models.JSONField(default=list, help_text="List of additional speakers/facilitators")
    
    # Meeting details
    meeting_platform = models.CharField(max_length=50, default='Zoom', help_text="Platform (Zoom, Teams, etc.)")
    meeting_url = models.URLField(blank=True, help_text="Meeting/webinar URL")
    meeting_id = models.CharField(max_length=100, blank=True, help_text="Meeting ID")
    meeting_password = models.CharField(max_length=50, blank=True, help_text="Meeting password")
    dial_in_number = models.CharField(max_length=50, blank=True, help_text="Phone dial-in number")
    
    # Resources and materials
    agenda = models.TextField(blank=True, help_text="Event agenda")
    prerequisites = models.TextField(blank=True, help_text="Prerequisites or preparation needed")
    materials_url = models.URLField(blank=True, help_text="Link to materials/handouts")
    recording_url = models.URLField(blank=True, help_text="Link to recording after event")
    
    # Images and media
    featured_image_url = models.URLField(blank=True, help_text="Featured image for the program")
    thumbnail_url = models.URLField(blank=True, help_text="Thumbnail image")
    
    # Status and publishing
    status = models.CharField(max_length=20, choices=PROGRAM_STATUS, default='draft')
    is_featured = models.BooleanField(default=False)
    is_free = models.BooleanField(default=True)
    
    # Engagement metrics
    registration_count = models.IntegerField(default=0)
    attendance_count = models.IntegerField(default=0)
    view_count = models.IntegerField(default=0)
    
    # Notifications
    send_reminders = models.BooleanField(default=True, help_text="Send reminder emails to registrants")
    reminder_hours = models.JSONField(default=list, help_text="Hours before event to send reminders (e.g., [24, 1])")
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    published_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        ordering = ['-is_featured', 'start_datetime']

    def __str__(self):
        return f"{self.title} - {self.start_datetime.strftime('%Y-%m-%d %H:%M')}"

    def save(self, *args, **kwargs):
        if self.status == 'published' and not self.published_at:
            self.published_at = timezone.now()
        super().save(*args, **kwargs)

    @property
    def is_upcoming(self):
        return self.start_datetime > timezone.now()

    @property
    def is_live(self):
        now = timezone.now()
        return self.start_datetime <= now <= self.end_datetime

    @property
    def is_past(self):
        return self.end_datetime < timezone.now()

    @property
    def can_register(self):
        if not self.registration_required:
            return False
        if self.registration_deadline and timezone.now() > self.registration_deadline:
            return False
        if self.max_participants and self.registration_count >= self.max_participants:
            return False
        return self.is_upcoming

    @property
    def spots_remaining(self):
        if not self.max_participants:
            return None
        return max(0, self.max_participants - self.registration_count)

class ProgramRegistration(models.Model):
    """User registrations for virtual programs"""
    
    REGISTRATION_STATUS = [
        ('registered', 'Registered'),
        ('attended', 'Attended'),
        ('no_show', 'No Show'),
        ('cancelled', 'Cancelled'),
    ]

    program = models.ForeignKey(VirtualProgram, on_delete=models.CASCADE, related_name='registrations')
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    
    # Registration details
    status = models.CharField(max_length=20, choices=REGISTRATION_STATUS, default='registered')
    registration_notes = models.TextField(blank=True, help_text="User's notes or questions")
    
    # Contact preferences
    email_reminders = models.BooleanField(default=True)
    sms_reminders = models.BooleanField(default=False)
    
    # Attendance tracking
    joined_at = models.DateTimeField(null=True, blank=True)
    left_at = models.DateTimeField(null=True, blank=True)
    attendance_duration_minutes = models.IntegerField(default=0)
    
    # Feedback
    rating = models.IntegerField(null=True, blank=True, help_text="Rating from 1-5")
    feedback = models.TextField(blank=True, help_text="User feedback after the event")
    
    # Timestamps
    registered_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        unique_together = ['program', 'user']
        ordering = ['-registered_at']

    def __str__(self):
        return f"{self.user.username} - {self.program.title}"

    @property
    def attended(self):
        return self.status == 'attended' or self.joined_at is not None

class ProgramSeries(models.Model):
    """Series of related virtual programs"""
    
    title = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    description = models.TextField()
    category = models.ForeignKey(ResourceCategory, on_delete=models.CASCADE, related_name='program_series')
    
    # Series details
    host_name = models.CharField(max_length=100)
    host_organization = models.CharField(max_length=200, blank=True)
    series_image_url = models.URLField(blank=True)
    
    # Scheduling
    start_date = models.DateField()
    end_date = models.DateField(null=True, blank=True)
    
    # Settings
    is_active = models.BooleanField(default=True)
    is_featured = models.BooleanField(default=False)
    
    # Engagement
    follower_count = models.IntegerField(default=0)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name_plural = "Program Series"
        ordering = ['-is_featured', '-start_date']

    def __str__(self):
        return self.title

    @property
    def program_count(self):
        return self.programs.filter(status='published').count()

    @property
    def upcoming_programs(self):
        return self.programs.filter(
            status='published',
            start_datetime__gt=timezone.now()
        ).order_by('start_datetime')

class SeriesFollower(models.Model):
    """Users following a program series"""
    
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    series = models.ForeignKey(ProgramSeries, on_delete=models.CASCADE, related_name='followers')
    notify_new_programs = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ['user', 'series']
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.user.username} follows {self.series.title}"

class ProgramReminder(models.Model):
    """Scheduled reminders for virtual programs"""
    
    REMINDER_TYPES = [
        ('email', 'Email'),
        ('sms', 'SMS'),
        ('push', 'Push Notification'),
    ]
    
    REMINDER_STATUS = [
        ('pending', 'Pending'),
        ('sent', 'Sent'),
        ('failed', 'Failed'),
        ('cancelled', 'Cancelled'),
    ]

    program = models.ForeignKey(VirtualProgram, on_delete=models.CASCADE, related_name='reminders')
    registration = models.ForeignKey(ProgramRegistration, on_delete=models.CASCADE, related_name='reminders')
    
    reminder_type = models.CharField(max_length=20, choices=REMINDER_TYPES, default='email')
    hours_before = models.IntegerField(help_text="Hours before event to send reminder")
    
    # Scheduling
    scheduled_time = models.DateTimeField()
    sent_at = models.DateTimeField(null=True, blank=True)
    
    # Status
    status = models.CharField(max_length=20, choices=REMINDER_STATUS, default='pending')
    error_message = models.TextField(blank=True)
    
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['scheduled_time']
        unique_together = ['registration', 'reminder_type', 'hours_before']

    def __str__(self):
        return f"{self.reminder_type} reminder for {self.registration.user.username} - {self.program.title}"

# Add relationship to ProgramSeries
VirtualProgram.add_to_class('series', models.ForeignKey(ProgramSeries, on_delete=models.SET_NULL, null=True, blank=True, related_name='programs'))

# Healthy Recipes Models
class RecipeCategory(models.Model):
    name = models.CharField(max_length=100)
    description = models.TextField(blank=True)
    slug = models.SlugField(unique=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        verbose_name_plural = "Recipe Categories"
        ordering = ['name']
    
    def __str__(self):
        return self.name

    @property
    def recipe_count(self):
        return self.recipes.filter(is_published=True).count()

class Recipe(models.Model):
    DIFFICULTY_CHOICES = [
        ('easy', 'Easy'),
        ('medium', 'Medium'),
        ('hard', 'Hard'),
    ]
    
    MEAL_TYPE_CHOICES = [
        ('breakfast', 'Breakfast'),
        ('lunch', 'Lunch'),
        ('dinner', 'Dinner'),
        ('snack', 'Snack'),
        ('dessert', 'Dessert'),
        ('beverage', 'Beverage'),
    ]
    
    title = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    description = models.TextField()
    category = models.ForeignKey(RecipeCategory, on_delete=models.CASCADE, related_name='recipes')
    
    # Recipe details
    prep_time = models.PositiveIntegerField(help_text="Preparation time in minutes")
    cook_time = models.PositiveIntegerField(help_text="Cooking time in minutes")
    servings = models.PositiveIntegerField(default=4)
    difficulty = models.CharField(max_length=10, choices=DIFFICULTY_CHOICES, default='easy')
    meal_type = models.CharField(max_length=20, choices=MEAL_TYPE_CHOICES)
    
    # Ingredients and instructions
    ingredients = models.TextField(help_text="List ingredients, one per line")
    instructions = models.TextField(help_text="Step-by-step cooking instructions")
    
    # Nutritional information
    calories_per_serving = models.PositiveIntegerField(null=True, blank=True)
    protein_grams = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    carbs_grams = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    fat_grams = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    fiber_grams = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    
    # Cancer-specific benefits
    cancer_benefits = models.TextField(blank=True, help_text="How this recipe benefits cancer patients")
    dietary_restrictions = models.CharField(max_length=200, blank=True, help_text="e.g., gluten-free, dairy-free, low-sodium")
    
    # Media and metadata
    image_url = models.URLField(blank=True)
    video_url = models.URLField(blank=True)
    source = models.CharField(max_length=200, blank=True, help_text="Recipe source or attribution")
    
    # Publishing
    is_featured = models.BooleanField(default=False)
    is_published = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return self.title
    
    @property
    def total_time(self):
        return self.prep_time + self.cook_time
    
    @property
    def ingredients_list(self):
        return [ingredient.strip() for ingredient in self.ingredients.split('\n') if ingredient.strip()]
    
    @property
    def instructions_list(self):
        return [instruction.strip() for instruction in self.instructions.split('\n') if instruction.strip()]

    @property
    def average_rating(self):
        ratings = self.ratings.all()
        if not ratings:
            return None
        return sum(r.rating for r in ratings) / len(ratings)

    @property
    def rating_count(self):
        return self.ratings.count()

class RecipeRating(models.Model):
    recipe = models.ForeignKey(Recipe, on_delete=models.CASCADE, related_name='ratings')
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    rating = models.PositiveIntegerField(choices=[(i, i) for i in range(1, 6)])  # 1-5 stars
    comment = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        unique_together = ['recipe', 'user']
    
    def __str__(self):
        return f"{self.user.username} rated {self.recipe.title}: {self.rating}/5"
# Healthy Recipes Models
class RecipeCategory(models.Model):
    name = models.CharField(max_length=100)
    description = models.TextField(blank=True)
    slug = models.SlugField(unique=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        verbose_name_plural = "Recipe Categories"
        ordering = ['name']
    
    def __str__(self):
        return self.name

    @property
    def recipe_count(self):
        return self.recipes.filter(is_published=True).count()

class Recipe(models.Model):
    DIFFICULTY_CHOICES = [
        ('easy', 'Easy'),
        ('medium', 'Medium'),
        ('hard', 'Hard'),
    ]
    
    MEAL_TYPE_CHOICES = [
        ('breakfast', 'Breakfast'),
        ('lunch', 'Lunch'),
        ('dinner', 'Dinner'),
        ('snack', 'Snack'),
        ('dessert', 'Dessert'),
        ('beverage', 'Beverage'),
    ]
    
    title = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    description = models.TextField()
    category = models.ForeignKey(RecipeCategory, on_delete=models.CASCADE, related_name='recipes')
    
    # Recipe details
    prep_time = models.PositiveIntegerField(help_text="Preparation time in minutes")
    cook_time = models.PositiveIntegerField(help_text="Cooking time in minutes")
    servings = models.PositiveIntegerField(default=4)
    difficulty = models.CharField(max_length=10, choices=DIFFICULTY_CHOICES, default='easy')
    meal_type = models.CharField(max_length=20, choices=MEAL_TYPE_CHOICES)
    
    # Ingredients and instructions
    ingredients = models.TextField(help_text="List ingredients, one per line")
    instructions = models.TextField(help_text="Step-by-step cooking instructions")
    
    # Nutritional information
    calories_per_serving = models.PositiveIntegerField(null=True, blank=True)
    protein_grams = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    carbs_grams = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    fat_grams = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    fiber_grams = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    
    # Cancer-specific benefits
    cancer_benefits = models.TextField(blank=True, help_text="How this recipe benefits cancer patients")
    dietary_restrictions = models.CharField(max_length=200, blank=True, help_text="e.g., gluten-free, dairy-free, low-sodium")
    
    # Media and metadata
    image_url = models.URLField(blank=True)
    video_url = models.URLField(blank=True)
    source = models.CharField(max_length=200, blank=True, help_text="Recipe source or attribution")
    
    # Publishing
    is_featured = models.BooleanField(default=False)
    is_published = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return self.title
    
    @property
    def total_time(self):
        return self.prep_time + self.cook_time
    
    @property
    def ingredients_list(self):
        return [ingredient.strip() for ingredient in self.ingredients.split('\n') if ingredient.strip()]
    
    @property
    def instructions_list(self):
        return [instruction.strip() for instruction in self.instructions.split('\n') if instruction.strip()]

    @property
    def average_rating(self):
        ratings = self.ratings.all()
        if not ratings:
            return None
        return sum(r.rating for r in ratings) / len(ratings)

    @property
    def rating_count(self):
        return self.ratings.count()

class RecipeRating(models.Model):
    recipe = models.ForeignKey(Recipe, on_delete=models.CASCADE, related_name='ratings')
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    rating = models.PositiveIntegerField(choices=[(i, i) for i in range(1, 6)])  # 1-5 stars
    comment = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        unique_together = ['recipe', 'user']
    
    def __str__(self):
        return f"{self.user.username} rated {self.recipe.title}: {self.rating}/5"

# Event Management System
class EventCategory(models.Model):
    """Categories for organizing events"""
    name = models.CharField(max_length=100, unique=True)
    description = models.TextField(blank=True)
    slug = models.SlugField(unique=True)
    color = models.CharField(max_length=20, default='blue', help_text="Color theme for category")
    icon = models.CharField(max_length=50, blank=True, help_text="Icon class name")
    is_active = models.BooleanField(default=True)
    sort_order = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name_plural = "Event Categories"
        ordering = ['sort_order', 'name']

    def __str__(self):
        return self.name

class Event(models.Model):
    """Events for the calendar system"""
    
    EVENT_TYPES = [
        ('workshop', 'Workshop'),
        ('seminar', 'Seminar'),
        ('support_group', 'Support Group'),
        ('webinar', 'Webinar'),
        ('conference', 'Conference'),
        ('fundraiser', 'Fundraiser'),
        ('awareness', 'Awareness Campaign'),
        ('screening', 'Health Screening'),
        ('social', 'Social Event'),
        ('educational', 'Educational Session'),
        ('memorial', 'Memorial Service'),
        ('celebration', 'Celebration'),
        ('other', 'Other'),
    ]
    
    EVENT_STATUS = [
        ('draft', 'Draft'),
        ('published', 'Published'),
        ('cancelled', 'Cancelled'),
        ('postponed', 'Postponed'),
        ('completed', 'Completed'),
    ]
    
    ACCESS_LEVELS = [
        ('public', 'Public - Anyone can attend'),
        ('registered', 'Registered Users Only'),
        ('members', 'Members Only'),
        ('invitation', 'Invitation Only'),
        ('private', 'Private Event'),
    ]
    
    RECURRENCE_TYPES = [
        ('none', 'One-time Event'),
        ('daily', 'Daily'),
        ('weekly', 'Weekly'),
        ('biweekly', 'Bi-weekly'),
        ('monthly', 'Monthly'),
        ('quarterly', 'Quarterly'),
        ('yearly', 'Yearly'),
    ]

    # Basic information
    title = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    description = models.TextField()
    detailed_description = models.TextField(blank=True)
    event_type = models.CharField(max_length=20, choices=EVENT_TYPES, default='workshop')
    category = models.ForeignKey(EventCategory, on_delete=models.CASCADE, related_name='events')
    
    # Scheduling
    start_datetime = models.DateTimeField()
    end_datetime = models.DateTimeField()
    timezone = models.CharField(max_length=50, default='Africa/Accra', help_text="Timezone for the event")
    all_day = models.BooleanField(default=False, help_text="All-day event")
    
    # Recurrence
    is_recurring = models.BooleanField(default=False)
    recurrence_type = models.CharField(max_length=20, choices=RECURRENCE_TYPES, default='none')
    recurrence_end_date = models.DateField(null=True, blank=True, help_text="When recurring events should stop")
    recurrence_count = models.IntegerField(null=True, blank=True, help_text="Number of occurrences")
    
    # Location
    is_virtual = models.BooleanField(default=False)
    location_name = models.CharField(max_length=200, blank=True, help_text="Venue name")
    location_address = models.TextField(blank=True, help_text="Full address")
    location_city = models.CharField(max_length=100, blank=True)
    location_region = models.CharField(max_length=100, blank=True, help_text="Ghana region")
    location_coordinates = models.CharField(max_length=50, blank=True, help_text="Latitude,Longitude")
    virtual_meeting_url = models.URLField(blank=True, help_text="Virtual meeting link")
    virtual_meeting_id = models.CharField(max_length=100, blank=True, help_text="Meeting ID")
    virtual_meeting_password = models.CharField(max_length=50, blank=True, help_text="Meeting password")
    
    # Registration and access
    access_level = models.CharField(max_length=20, choices=ACCESS_LEVELS, default='public')
    registration_required = models.BooleanField(default=True)
    registration_deadline = models.DateTimeField(null=True, blank=True)
    max_attendees = models.IntegerField(null=True, blank=True, help_text="Maximum number of attendees")
    min_attendees = models.IntegerField(null=True, blank=True, help_text="Minimum attendees to proceed")
    
    # Cost and fees
    is_free = models.BooleanField(default=True)
    cost = models.DecimalField(max_digits=10, decimal_places=2, default=0.00, help_text="Event cost in GHS")
    early_bird_cost = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True, help_text="Early bird price")
    early_bird_deadline = models.DateTimeField(null=True, blank=True)
    
    # Organizer information
    organizer_name = models.CharField(max_length=100)
    organizer_organization = models.CharField(max_length=200, blank=True)
    organizer_email = models.EmailField(blank=True)
    organizer_phone = models.CharField(max_length=20, blank=True)
    
    # Speakers and facilitators
    speakers = models.JSONField(default=list, help_text="List of speakers/facilitators")
    
    # Content and media
    agenda = models.TextField(blank=True, help_text="Event agenda")
    requirements = models.TextField(blank=True, help_text="What attendees should bring/prepare")
    target_audience = models.JSONField(default=list, help_text="Target audience types")
    tags = models.JSONField(default=list, help_text="Tags for categorization")
    
    # Media
    featured_image_url = models.URLField(blank=True, help_text="Featured image for the event")
    gallery_images = models.JSONField(default=list, help_text="Additional event images")
    
    # External links
    website_url = models.URLField(blank=True, help_text="Event website")
    facebook_event_url = models.URLField(blank=True, help_text="Facebook event page")
    registration_url = models.URLField(blank=True, help_text="External registration link")
    
    # Status and publishing
    status = models.CharField(max_length=20, choices=EVENT_STATUS, default='draft')
    is_featured = models.BooleanField(default=False)
    is_cancelled = models.BooleanField(default=False)
    cancellation_reason = models.TextField(blank=True)
    
    # Engagement metrics
    view_count = models.IntegerField(default=0)
    registration_count = models.IntegerField(default=0)
    attendance_count = models.IntegerField(default=0)
    
    # Notifications
    send_reminders = models.BooleanField(default=True, help_text="Send reminder notifications")
    reminder_hours = models.JSONField(default=list, help_text="Hours before event to send reminders")
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    published_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        ordering = ['-is_featured', 'start_datetime']

    def __str__(self):
        return f"{self.title} - {self.start_datetime.strftime('%Y-%m-%d %H:%M')}"

    def save(self, *args, **kwargs):
        if self.status == 'published' and not self.published_at:
            self.published_at = timezone.now()
        super().save(*args, **kwargs)

    @property
    def is_upcoming(self):
        return self.start_datetime > timezone.now()

    @property
    def is_live(self):
        now = timezone.now()
        return self.start_datetime <= now <= self.end_datetime

    @property
    def is_past(self):
        return self.end_datetime < timezone.now()

    @property
    def can_register(self):
        if not self.registration_required:
            return False
        if self.registration_deadline and timezone.now() > self.registration_deadline:
            return False
        if self.max_attendees and self.registration_count >= self.max_attendees:
            return False
        return self.is_upcoming and self.status == 'published'

    @property
    def spots_remaining(self):
        if not self.max_attendees:
            return None
        return max(0, self.max_attendees - self.registration_count)

    @property
    def current_cost(self):
        """Get current cost considering early bird pricing"""
        if not self.is_free:
            if (self.early_bird_cost and self.early_bird_deadline and 
                timezone.now() <= self.early_bird_deadline):
                return self.early_bird_cost
        return self.cost

    @property
    def duration_hours(self):
        """Calculate event duration in hours"""
        if self.all_day:
            return 24
        duration = self.end_datetime - self.start_datetime
        return duration.total_seconds() / 3600

class EventRegistration(models.Model):
    """User registrations for events"""
    
    REGISTRATION_STATUS = [
        ('registered', 'Registered'),
        ('confirmed', 'Confirmed'),
        ('attended', 'Attended'),
        ('no_show', 'No Show'),
        ('cancelled', 'Cancelled'),
        ('waitlisted', 'Waitlisted'),
    ]

    event = models.ForeignKey(Event, on_delete=models.CASCADE, related_name='registrations')
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    
    # Registration details
    status = models.CharField(max_length=20, choices=REGISTRATION_STATUS, default='registered')
    registration_notes = models.TextField(blank=True, help_text="User's notes or special requests")
    
    # Contact information (may differ from user profile)
    contact_name = models.CharField(max_length=100, blank=True)
    contact_email = models.EmailField(blank=True)
    contact_phone = models.CharField(max_length=20, blank=True)
    
    # Additional attendees (if user is registering for others)
    additional_attendees = models.JSONField(default=list, help_text="List of additional attendees")
    total_attendees = models.IntegerField(default=1, help_text="Total number of people including user")
    
    # Preferences
    dietary_requirements = models.TextField(blank=True, help_text="Dietary restrictions or requirements")
    accessibility_needs = models.TextField(blank=True, help_text="Accessibility accommodations needed")
    
    # Payment (if applicable)
    amount_paid = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    payment_status = models.CharField(max_length=20, default='pending', 
                                    choices=[('pending', 'Pending'), ('paid', 'Paid'), ('refunded', 'Refunded')])
    payment_reference = models.CharField(max_length=100, blank=True)
    
    # Attendance tracking
    checked_in_at = models.DateTimeField(null=True, blank=True)
    checked_out_at = models.DateTimeField(null=True, blank=True)
    attendance_notes = models.TextField(blank=True)
    
    # Feedback
    rating = models.IntegerField(null=True, blank=True, help_text="Event rating from 1-5")
    feedback = models.TextField(blank=True, help_text="User feedback after the event")
    would_recommend = models.BooleanField(null=True, blank=True)
    
    # Timestamps
    registered_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        unique_together = ['event', 'user']
        ordering = ['-registered_at']

    def __str__(self):
        return f"{self.user.username} - {self.event.title}"

    @property
    def attended(self):
        return self.status == 'attended' or self.checked_in_at is not None

class EventReminder(models.Model):
    """Scheduled reminders for events"""
    
    REMINDER_TYPES = [
        ('email', 'Email'),
        ('sms', 'SMS'),
        ('push', 'Push Notification'),
    ]
    
    REMINDER_STATUS = [
        ('pending', 'Pending'),
        ('sent', 'Sent'),
        ('failed', 'Failed'),
        ('cancelled', 'Cancelled'),
    ]

    event = models.ForeignKey(Event, on_delete=models.CASCADE, related_name='reminders')
    registration = models.ForeignKey(EventRegistration, on_delete=models.CASCADE, related_name='reminders')
    
    reminder_type = models.CharField(max_length=20, choices=REMINDER_TYPES, default='email')
    hours_before = models.IntegerField(help_text="Hours before event to send reminder")
    
    # Scheduling
    scheduled_time = models.DateTimeField()
    sent_at = models.DateTimeField(null=True, blank=True)
    
    # Status
    status = models.CharField(max_length=20, choices=REMINDER_STATUS, default='pending')
    error_message = models.TextField(blank=True)
    
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['scheduled_time']
        unique_together = ['registration', 'reminder_type', 'hours_before']

    def __str__(self):
        return f"{self.reminder_type} reminder for {self.registration.user.username} - {self.event.title}"

class EventView(models.Model):
    """Track event views for analytics"""
    event = models.ForeignKey(Event, on_delete=models.CASCADE, related_name='views')
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, blank=True)
    ip_address = models.GenericIPAddressField()
    user_agent = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

class EventWishlist(models.Model):
    """Users can save events they're interested in"""
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    event = models.ForeignKey(Event, on_delete=models.CASCADE, related_name='wishlisted_by')
    notes = models.TextField(blank=True, help_text="Personal notes about this event")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ['user', 'event']
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.user.username} - {self.event.title}"