from rest_framework import serializers
from django.utils import timezone
from .models import ResourceCategory, EducationalResource, ResourceLike, ResourceBookmark, ResourceFeedback

class ResourceCategorySerializer(serializers.ModelSerializer):
    subcategories = serializers.SerializerMethodField()
    resource_count = serializers.SerializerMethodField()
    full_path = serializers.ReadOnlyField()

    class Meta:
        model = ResourceCategory
        fields = ['id', 'name', 'description', 'slug', 'parent', 'icon', 'color', 
                 'sort_order', 'is_active', 'subcategories', 'resource_count', 'full_path']

    def get_subcategories(self, obj):
        if obj.subcategories.exists():
            return ResourceCategorySerializer(obj.subcategories.filter(is_active=True), many=True).data
        return []

    def get_resource_count(self, obj):
        return obj.resources.filter(is_published=True).count()

class EducationalResourceListSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True)
    category_slug = serializers.CharField(source='category.slug', read_only=True)
    reading_time = serializers.ReadOnlyField()
    is_liked = serializers.SerializerMethodField()
    is_bookmarked = serializers.SerializerMethodField()

    class Meta:
        model = EducationalResource
        fields = ['id', 'title', 'slug', 'description', 'resource_type', 'category_name', 
                 'category_slug', 'target_audience', 'difficulty_level', 'author', 
                 'is_featured', 'published_at', 'tags', 'view_count', 'like_count', 
                 'reading_time', 'is_liked', 'is_bookmarked', 'external_url', 'video_url']

    def get_is_liked(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return ResourceLike.objects.filter(user=request.user, resource=obj).exists()
        return False

    def get_is_bookmarked(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return ResourceBookmark.objects.filter(user=request.user, resource=obj).exists()
        return False

class EducationalResourceDetailSerializer(serializers.ModelSerializer):
    category = ResourceCategorySerializer(read_only=True)
    reading_time = serializers.ReadOnlyField()
    is_liked = serializers.SerializerMethodField()
    is_bookmarked = serializers.SerializerMethodField()
    related_resources = serializers.SerializerMethodField()
    average_rating = serializers.SerializerMethodField()
    feedback_count = serializers.SerializerMethodField()

    class Meta:
        model = EducationalResource
        fields = ['id', 'title', 'slug', 'description', 'content', 'resource_type', 
                 'category', 'target_audience', 'difficulty_level', 'author', 
                 'reviewed_by', 'medical_disclaimer', 'external_url', 'video_url', 
                 'download_url', 'tags', 'keywords', 'is_featured', 'published_at', 
                 'last_reviewed', 'view_count', 'like_count', 'download_count', 
                 'reading_time', 'is_liked', 'is_bookmarked', 'related_resources',
                 'average_rating', 'feedback_count', 'created_at', 'updated_at']

    def get_is_liked(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return ResourceLike.objects.filter(user=request.user, resource=obj).exists()
        return False

    def get_is_bookmarked(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return ResourceBookmark.objects.filter(user=request.user, resource=obj).exists()
        return False

    def get_related_resources(self, obj):
        # Get related resources from same category or with similar tags
        related = EducationalResource.objects.filter(
            category=obj.category,
            is_published=True
        ).exclude(id=obj.id)[:3]
        
        return EducationalResourceListSerializer(related, many=True, context=self.context).data

    def get_average_rating(self, obj):
        feedback = obj.feedback.all()
        if feedback.exists():
            return round(sum(f.rating for f in feedback) / len(feedback), 1)
        return None

    def get_feedback_count(self, obj):
        return obj.feedback.count()

class ResourceLikeSerializer(serializers.ModelSerializer):
    class Meta:
        model = ResourceLike
        fields = ['id', 'resource', 'created_at']
        read_only_fields = ['user']

class ResourceBookmarkSerializer(serializers.ModelSerializer):
    resource = EducationalResourceListSerializer(read_only=True)

    class Meta:
        model = ResourceBookmark
        fields = ['id', 'resource', 'created_at']
        read_only_fields = ['user']

class ResourceFeedbackSerializer(serializers.ModelSerializer):
    user_display_name = serializers.SerializerMethodField()

    class Meta:
        model = ResourceFeedback
        fields = ['id', 'resource', 'rating', 'comment', 'is_anonymous', 
                 'user_display_name', 'created_at']
        read_only_fields = ['user']

    def get_user_display_name(self, obj):
        if obj.is_anonymous or not obj.user:
            return "Anonymous"
        return obj.user.display_name or obj.user.username

class CreateResourceFeedbackSerializer(serializers.ModelSerializer):
    class Meta:
        model = ResourceFeedback
        fields = ['resource', 'rating', 'comment', 'is_anonymous']

# Clinical Trials Serializers
from .models import (
    ClinicalTrial, TrialInterest, TrialView,
    LearningCourse, CourseModule, CourseLessson, CourseEnrollment,
    LessonProgress, CourseRating, LearningMaterial, MaterialDownload
)

class ClinicalTrialListSerializer(serializers.ModelSerializer):
    is_interested = serializers.SerializerMethodField()
    location_summary = serializers.SerializerMethodField()
    condition_summary = serializers.SerializerMethodField()

    class Meta:
        model = ClinicalTrial
        fields = ['id', 'nct_id', 'title', 'brief_title', 'brief_summary', 'overall_status', 
                 'phase', 'study_type', 'start_date', 'completion_date', 'conditions', 
                 'interventions', 'minimum_age', 'maximum_age', 'gender', 'is_available_in_ghana',
                 'is_featured', 'view_count', 'is_interested', 'location_summary', 
                 'condition_summary', 'created_at']

    def get_is_interested(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return TrialInterest.objects.filter(user=request.user, trial=obj).exists()
        return False

    def get_location_summary(self, obj):
        if obj.is_available_in_ghana and obj.ghana_locations:
            return f"{len(obj.ghana_locations)} locations in Ghana"
        elif obj.locations:
            return f"{len(obj.locations)} locations"
        return "Location information not available"

    def get_condition_summary(self, obj):
        if obj.conditions:
            return ", ".join(obj.conditions[:3])  # Show first 3 conditions
        return "No conditions specified"

class ClinicalTrialDetailSerializer(serializers.ModelSerializer):
    is_interested = serializers.SerializerMethodField()
    related_trials = serializers.SerializerMethodField()
    interest_count = serializers.SerializerMethodField()

    class Meta:
        model = ClinicalTrial
        fields = ['id', 'nct_id', 'title', 'brief_title', 'official_title', 'brief_summary', 
                 'detailed_description', 'primary_purpose', 'study_type', 'phase', 
                 'overall_status', 'start_date', 'completion_date', 'last_update_date',
                 'conditions', 'interventions', 'keywords', 'minimum_age', 'maximum_age', 
                 'gender', 'healthy_volunteers', 'eligibility_criteria', 'contact_name', 
                 'contact_phone', 'contact_email', 'locations', 'lead_sponsor', 
                 'collaborators', 'clinicaltrials_gov_url', 'study_website', 
                 'is_available_in_ghana', 'ghana_locations', 'ghana_contact_info',
                 'is_featured', 'view_count', 'is_interested', 'related_trials', 
                 'interest_count', 'created_at', 'updated_at']

    def get_is_interested(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return TrialInterest.objects.filter(user=request.user, trial=obj).exists()
        return False

    def get_related_trials(self, obj):
        # Find trials with similar conditions
        related = ClinicalTrial.objects.filter(
            conditions__overlap=obj.conditions,
            overall_status__in=['recruiting', 'active']
        ).exclude(id=obj.id)[:3]
        
        return ClinicalTrialListSerializer(related, many=True, context=self.context).data

    def get_interest_count(self, obj):
        return obj.interested_users.count()

class TrialInterestSerializer(serializers.ModelSerializer):
    trial = ClinicalTrialListSerializer(read_only=True)

    class Meta:
        model = TrialInterest
        fields = ['id', 'trial', 'notes', 'created_at']
        read_only_fields = ['user']

class CreateTrialInterestSerializer(serializers.ModelSerializer):
    class Meta:
        model = TrialInterest
        fields = ['trial', 'notes']

# Learning Portal Serializers
class CourseLesssonListSerializer(serializers.ModelSerializer):
    is_completed = serializers.SerializerMethodField()
    
    class Meta:
        model = CourseLessson
        fields = ['id', 'title', 'description', 'lesson_type', 'sort_order', 
                 'duration_minutes', 'is_required', 'is_completed']

    def get_is_completed(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return LessonProgress.objects.filter(
                user=request.user, 
                lesson=obj, 
                is_completed=True
            ).exists()
        return False

class CourseModuleSerializer(serializers.ModelSerializer):
    lessons = CourseLesssonListSerializer(many=True, read_only=True)
    completed_lessons = serializers.SerializerMethodField()
    total_lessons = serializers.SerializerMethodField()
    
    class Meta:
        model = CourseModule
        fields = ['id', 'title', 'description', 'sort_order', 'duration_minutes', 
                 'lessons', 'completed_lessons', 'total_lessons']

    def get_completed_lessons(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return LessonProgress.objects.filter(
                user=request.user,
                lesson__module=obj,
                is_completed=True
            ).count()
        return 0

    def get_total_lessons(self, obj):
        return obj.lessons.filter(is_published=True).count()

class LearningCourseListSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True)
    is_enrolled = serializers.SerializerMethodField()
    user_progress = serializers.SerializerMethodField()
    total_modules = serializers.SerializerMethodField()
    total_lessons = serializers.SerializerMethodField()
    
    class Meta:
        model = LearningCourse
        fields = ['id', 'title', 'slug', 'description', 'level', 'duration_hours',
                 'category_name', 'instructor_name', 'thumbnail_url', 'is_featured',
                 'is_free', 'enrollment_count', 'average_rating', 'completion_rate',
                 'is_enrolled', 'user_progress', 'total_modules', 'total_lessons',
                 'published_at']

    def get_is_enrolled(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return CourseEnrollment.objects.filter(user=request.user, course=obj).exists()
        return False

    def get_user_progress(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            try:
                enrollment = CourseEnrollment.objects.get(user=request.user, course=obj)
                return enrollment.progress_percentage
            except CourseEnrollment.DoesNotExist:
                return 0
        return 0

    def get_total_modules(self, obj):
        return obj.modules.filter(is_published=True).count()

    def get_total_lessons(self, obj):
        return CourseLessson.objects.filter(
            module__course=obj,
            module__is_published=True,
            is_published=True
        ).count()

class LearningCourseDetailSerializer(serializers.ModelSerializer):
    category = ResourceCategorySerializer(read_only=True)
    modules = CourseModuleSerializer(many=True, read_only=True)
    is_enrolled = serializers.SerializerMethodField()
    user_progress = serializers.SerializerMethodField()
    user_rating = serializers.SerializerMethodField()
    recent_ratings = serializers.SerializerMethodField()
    related_courses = serializers.SerializerMethodField()
    
    class Meta:
        model = LearningCourse
        fields = ['id', 'title', 'slug', 'description', 'detailed_description',
                 'level', 'duration_hours', 'category', 'learning_objectives',
                 'prerequisites', 'target_audience', 'thumbnail_url', 'intro_video_url',
                 'instructor_name', 'instructor_bio', 'instructor_credentials',
                 'is_featured', 'is_free', 'enrollment_count', 'completion_count',
                 'average_rating', 'completion_rate', 'modules', 'is_enrolled',
                 'user_progress', 'user_rating', 'recent_ratings', 'related_courses',
                 'published_at', 'created_at']

    def get_is_enrolled(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return CourseEnrollment.objects.filter(user=request.user, course=obj).exists()
        return False

    def get_user_progress(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            try:
                enrollment = CourseEnrollment.objects.get(user=request.user, course=obj)
                return {
                    'progress_percentage': enrollment.progress_percentage,
                    'enrolled_at': enrollment.enrolled_at,
                    'started_at': enrollment.started_at,
                    'completed_at': enrollment.completed_at,
                    'last_accessed_at': enrollment.last_accessed_at
                }
            except CourseEnrollment.DoesNotExist:
                return None
        return None

    def get_user_rating(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            try:
                rating = CourseRating.objects.get(user=request.user, course=obj)
                return {
                    'rating': rating.rating,
                    'review': rating.review,
                    'created_at': rating.created_at
                }
            except CourseRating.DoesNotExist:
                return None
        return None

    def get_recent_ratings(self, obj):
        recent_ratings = obj.ratings.order_by('-created_at')[:5]
        return [{
            'rating': r.rating,
            'review': r.review,
            'user_name': 'Anonymous' if r.is_anonymous else (r.user.display_name or r.user.username),
            'created_at': r.created_at
        } for r in recent_ratings]

    def get_related_courses(self, obj):
        related = LearningCourse.objects.filter(
            category=obj.category,
            status='published'
        ).exclude(id=obj.id)[:3]
        
        return LearningCourseListSerializer(related, many=True, context=self.context).data

class CourseEnrollmentSerializer(serializers.ModelSerializer):
    course = LearningCourseListSerializer(read_only=True)
    
    class Meta:
        model = CourseEnrollment
        fields = ['id', 'course', 'enrolled_at', 'started_at', 'completed_at',
                 'progress_percentage', 'last_accessed_at']

class LessonProgressSerializer(serializers.ModelSerializer):
    lesson = CourseLesssonListSerializer(read_only=True)
    
    class Meta:
        model = LessonProgress
        fields = ['id', 'lesson', 'is_completed', 'completion_percentage',
                 'time_spent_minutes', 'started_at', 'completed_at', 'last_accessed_at']

class CourseRatingSerializer(serializers.ModelSerializer):
    user_name = serializers.SerializerMethodField()
    
    class Meta:
        model = CourseRating
        fields = ['id', 'rating', 'review', 'user_name', 'is_anonymous', 'created_at']

    def get_user_name(self, obj):
        if obj.is_anonymous or not obj.user:
            return "Anonymous"
        return obj.user.display_name or obj.user.username

class CreateCourseRatingSerializer(serializers.ModelSerializer):
    class Meta:
        model = CourseRating
        fields = ['rating', 'review', 'is_anonymous']

class LearningMaterialListSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True)
    course_title = serializers.CharField(source='course.title', read_only=True)
    file_size_display = serializers.SerializerMethodField()
    
    class Meta:
        model = LearningMaterial
        fields = ['id', 'title', 'slug', 'description', 'material_type', 'category_name',
                 'course_title', 'tags', 'target_audience', 'file_url', 'external_url',
                 'preview_image_url', 'file_size_display', 'language', 'is_featured',
                 'requires_enrollment', 'download_count', 'view_count', 'created_at']

    def get_file_size_display(self, obj):
        if obj.file_size_mb:
            if obj.file_size_mb < 1:
                return f"{int(obj.file_size_mb * 1024)} KB"
            else:
                return f"{obj.file_size_mb:.1f} MB"
        return None

class LearningMaterialDetailSerializer(serializers.ModelSerializer):
    category = ResourceCategorySerializer(read_only=True)
    course = LearningCourseListSerializer(read_only=True)
    related_materials = serializers.SerializerMethodField()
    file_size_display = serializers.SerializerMethodField()
    
    class Meta:
        model = LearningMaterial
        fields = ['id', 'title', 'slug', 'description', 'material_type', 'category',
                 'course', 'tags', 'target_audience', 'file_url', 'external_url',
                 'preview_image_url', 'file_size_mb', 'file_size_display', 'language',
                 'is_featured', 'requires_enrollment', 'download_count', 'view_count',
                 'related_materials', 'created_at', 'updated_at']

    def get_related_materials(self, obj):
        related = LearningMaterial.objects.filter(
            category=obj.category,
            is_published=True
        ).exclude(id=obj.id)[:3]
        
        return LearningMaterialListSerializer(related, many=True, context=self.context).data

    def get_file_size_display(self, obj):
        if obj.file_size_mb:
            if obj.file_size_mb < 1:
                return f"{int(obj.file_size_mb * 1024)} KB"
            else:
                return f"{obj.file_size_mb:.1f} MB"
        return None

# Educational Materials Ordering Serializers
from .models import (
    OrderableMaterial, MaterialOrder, MaterialOrderItem, 
    MaterialOrderStatusHistory, MaterialWishlist
)

class OrderableMaterialListSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True)
    category_slug = serializers.CharField(source='category.slug', read_only=True)
    is_wishlisted = serializers.SerializerMethodField()
    total_cost_display = serializers.SerializerMethodField()
    availability_display = serializers.SerializerMethodField()
    
    class Meta:
        model = OrderableMaterial
        fields = ['id', 'title', 'slug', 'description', 'material_format', 'category_name',
                 'category_slug', 'target_audience', 'dimensions', 'pages', 'language',
                 'availability_status', 'availability_display', 'stock_quantity', 
                 'max_order_quantity', 'min_order_quantity', 'is_free', 'unit_cost',
                 'shipping_cost', 'total_cost_display', 'preview_image_url', 'tags',
                 'is_featured', 'is_new', 'view_count', 'order_count', 'is_wishlisted',
                 'created_at']

    def get_is_wishlisted(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return MaterialWishlist.objects.filter(user=request.user, material=obj).exists()
        return False

    def get_total_cost_display(self, obj):
        if obj.is_free:
            return "Free"
        total = obj.unit_cost + obj.shipping_cost
        return f"GHS {total:.2f}"

    def get_availability_display(self, obj):
        status_map = {
            'available': f"Available ({obj.stock_quantity} in stock)",
            'limited': f"Limited Stock ({obj.stock_quantity} remaining)",
            'out_of_stock': "Out of Stock",
            'discontinued': "Discontinued",
            'coming_soon': "Coming Soon"
        }
        return status_map.get(obj.availability_status, obj.availability_status)

class OrderableMaterialDetailSerializer(serializers.ModelSerializer):
    category = ResourceCategorySerializer(read_only=True)
    related_resource = EducationalResourceListSerializer(read_only=True)
    is_wishlisted = serializers.SerializerMethodField()
    related_materials = serializers.SerializerMethodField()
    total_cost_display = serializers.SerializerMethodField()
    availability_display = serializers.SerializerMethodField()
    
    class Meta:
        model = OrderableMaterial
        fields = ['id', 'title', 'slug', 'description', 'detailed_description',
                 'material_format', 'category', 'target_audience', 'dimensions',
                 'pages', 'weight_grams', 'language', 'availability_status',
                 'availability_display', 'stock_quantity', 'max_order_quantity',
                 'min_order_quantity', 'is_free', 'unit_cost', 'shipping_cost',
                 'total_cost_display', 'preview_image_url', 'sample_pdf_url',
                 'related_resource', 'author', 'publisher', 'publication_date',
                 'isbn', 'tags', 'keywords', 'is_featured', 'is_new', 'view_count',
                 'order_count', 'is_wishlisted', 'related_materials', 'created_at',
                 'updated_at']

    def get_is_wishlisted(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return MaterialWishlist.objects.filter(user=request.user, material=obj).exists()
        return False

    def get_related_materials(self, obj):
        related = OrderableMaterial.objects.filter(
            category=obj.category,
            is_published=True,
            availability_status__in=['available', 'limited']
        ).exclude(id=obj.id)[:4]
        
        return OrderableMaterialListSerializer(related, many=True, context=self.context).data

    def get_total_cost_display(self, obj):
        if obj.is_free:
            return "Free"
        total = obj.unit_cost + obj.shipping_cost
        return f"GHS {total:.2f}"

    def get_availability_display(self, obj):
        status_map = {
            'available': f"Available ({obj.stock_quantity} in stock)",
            'limited': f"Limited Stock ({obj.stock_quantity} remaining)",
            'out_of_stock': "Out of Stock",
            'discontinued': "Discontinued",
            'coming_soon': "Coming Soon"
        }
        return status_map.get(obj.availability_status, obj.availability_status)

class MaterialOrderItemSerializer(serializers.ModelSerializer):
    material = OrderableMaterialListSerializer(read_only=True)
    material_id = serializers.IntegerField(write_only=True)
    total_cost_display = serializers.SerializerMethodField()
    
    class Meta:
        model = MaterialOrderItem
        fields = ['id', 'material', 'material_id', 'quantity', 'unit_cost', 
                 'total_cost', 'total_cost_display', 'notes', 'created_at']

    def get_total_cost_display(self, obj):
        if obj.total_cost == 0:
            return "Free"
        return f"GHS {obj.total_cost:.2f}"

class CreateMaterialOrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = MaterialOrderItem
        fields = ['material_id', 'quantity', 'notes']
        
    def validate_material_id(self, value):
        try:
            material = OrderableMaterial.objects.get(id=value, is_published=True)
            if not material.is_available:
                raise serializers.ValidationError("This material is not available for ordering.")
            return value
        except OrderableMaterial.DoesNotExist:
            raise serializers.ValidationError("Material not found.")
    
    def validate_quantity(self, value):
        if value < 1:
            raise serializers.ValidationError("Quantity must be at least 1.")
        return value

class MaterialOrderSerializer(serializers.ModelSerializer):
    items = MaterialOrderItemSerializer(many=True, read_only=True)
    status_display = serializers.SerializerMethodField()
    total_cost_display = serializers.SerializerMethodField()
    delivery_address = serializers.SerializerMethodField()
    
    class Meta:
        model = MaterialOrder
        fields = ['id', 'order_number', 'status', 'status_display', 'delivery_method',
                 'tracking_number', 'delivery_name', 'delivery_organization',
                 'delivery_address', 'delivery_phone', 'delivery_email', 'purpose',
                 'special_instructions', 'subtotal', 'shipping_cost', 'total_cost',
                 'total_cost_display', 'requested_delivery_date', 'total_items',
                 'items', 'created_at', 'updated_at', 'approved_at', 'shipped_at',
                 'delivered_at']

    def get_status_display(self, obj):
        status_map = {
            'pending': 'Pending Review',
            'approved': 'Approved',
            'processing': 'Processing',
            'shipped': 'Shipped',
            'delivered': 'Delivered',
            'cancelled': 'Cancelled',
            'rejected': 'Rejected'
        }
        return status_map.get(obj.status, obj.status)

    def get_total_cost_display(self, obj):
        if obj.total_cost == 0:
            return "Free"
        return f"GHS {obj.total_cost:.2f}"

    def get_delivery_address(self, obj):
        address_parts = [obj.delivery_address_line1]
        if obj.delivery_address_line2:
            address_parts.append(obj.delivery_address_line2)
        address_parts.extend([obj.delivery_city, obj.delivery_region])
        if obj.delivery_postal_code:
            address_parts.append(obj.delivery_postal_code)
        return ", ".join(address_parts)

class CreateMaterialOrderSerializer(serializers.ModelSerializer):
    items = CreateMaterialOrderItemSerializer(many=True, write_only=True)
    
    class Meta:
        model = MaterialOrder
        fields = ['delivery_name', 'delivery_organization', 'delivery_address_line1',
                 'delivery_address_line2', 'delivery_city', 'delivery_region',
                 'delivery_postal_code', 'delivery_phone', 'delivery_email',
                 'purpose', 'special_instructions', 'delivery_method',
                 'requested_delivery_date', 'items']

    def validate_items(self, value):
        if not value:
            raise serializers.ValidationError("At least one item is required.")
        
        # Check for duplicate materials
        material_ids = [item['material_id'] for item in value]
        if len(material_ids) != len(set(material_ids)):
            raise serializers.ValidationError("Duplicate materials are not allowed.")
        
        # Validate quantities against material limits
        for item_data in value:
            try:
                material = OrderableMaterial.objects.get(id=item_data['material_id'])
                quantity = item_data['quantity']
                
                if quantity < material.min_order_quantity:
                    raise serializers.ValidationError(
                        f"Minimum quantity for {material.title} is {material.min_order_quantity}."
                    )
                
                if quantity > material.max_order_quantity:
                    raise serializers.ValidationError(
                        f"Maximum quantity for {material.title} is {material.max_order_quantity}."
                    )
                
                if quantity > material.stock_quantity:
                    raise serializers.ValidationError(
                        f"Only {material.stock_quantity} units of {material.title} are available."
                    )
                    
            except OrderableMaterial.DoesNotExist:
                raise serializers.ValidationError(f"Material with ID {item_data['material_id']} not found.")
        
        return value

    def create(self, validated_data):
        items_data = validated_data.pop('items')
        order = MaterialOrder.objects.create(
            user=self.context['request'].user,
            **validated_data
        )
        
        # Create order items and calculate costs
        subtotal = 0
        shipping_cost = 0
        
        for item_data in items_data:
            material = OrderableMaterial.objects.get(id=item_data['material_id'])
            quantity = item_data['quantity']
            
            unit_cost = material.unit_cost if not material.is_free else 0
            item_total = unit_cost * quantity
            
            MaterialOrderItem.objects.create(
                order=order,
                material=material,
                quantity=quantity,
                unit_cost=unit_cost,
                total_cost=item_total,
                notes=item_data.get('notes', '')
            )
            
            subtotal += item_total
            shipping_cost += material.shipping_cost * quantity
        
        # Update order totals
        order.subtotal = subtotal
        order.shipping_cost = shipping_cost
        order.total_cost = subtotal + shipping_cost
        order.save()
        
        return order

class MaterialWishlistSerializer(serializers.ModelSerializer):
    material = OrderableMaterialListSerializer(read_only=True)
    
    class Meta:
        model = MaterialWishlist
        fields = ['id', 'material', 'quantity', 'notes', 'created_at']

class CreateMaterialWishlistSerializer(serializers.ModelSerializer):
    class Meta:
        model = MaterialWishlist
        fields = ['material', 'quantity', 'notes']

class MaterialOrderStatusHistorySerializer(serializers.ModelSerializer):
    changed_by_name = serializers.SerializerMethodField()
    
    class Meta:
        model = MaterialOrderStatusHistory
        fields = ['id', 'previous_status', 'new_status', 'changed_by_name', 
                 'notes', 'created_at']

    def get_changed_by_name(self, obj):
        if obj.changed_by:
            return obj.changed_by.display_name or obj.changed_by.username
        return "System"

# Virtual Programs Serializers
from .models import (
    VirtualProgram, ProgramRegistration, ProgramSeries, 
    SeriesFollower, ProgramReminder
)

class ProgramSeriesListSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True)
    program_count = serializers.ReadOnlyField()
    is_following = serializers.SerializerMethodField()
    
    class Meta:
        model = ProgramSeries
        fields = ['id', 'title', 'slug', 'description', 'category_name', 'host_name',
                 'host_organization', 'series_image_url', 'start_date', 'end_date',
                 'is_featured', 'program_count', 'follower_count', 'is_following']

    def get_is_following(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return SeriesFollower.objects.filter(user=request.user, series=obj).exists()
        return False

class VirtualProgramListSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True)
    series_title = serializers.CharField(source='series.title', read_only=True)
    is_registered = serializers.SerializerMethodField()
    status_display = serializers.SerializerMethodField()
    time_until_event = serializers.SerializerMethodField()
    spots_remaining = serializers.ReadOnlyField()
    
    class Meta:
        model = VirtualProgram
        fields = ['id', 'title', 'slug', 'description', 'program_type', 'category_name',
                 'series_title', 'start_datetime', 'end_datetime', 'timezone', 
                 'duration_minutes', 'access_level', 'max_participants', 'host_name',
                 'host_title', 'featured_image_url', 'thumbnail_url', 'is_featured',
                 'is_free', 'registration_count', 'view_count', 'is_registered',
                 'status_display', 'time_until_event', 'spots_remaining', 'can_register']

    def get_is_registered(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return ProgramRegistration.objects.filter(
                user=request.user, 
                program=obj,
                status__in=['registered', 'attended']
            ).exists()
        return False

    def get_status_display(self, obj):
        if obj.is_live:
            return "Live Now"
        elif obj.is_upcoming:
            return "Upcoming"
        elif obj.is_past:
            return "Completed"
        else:
            return obj.get_status_display()

    def get_time_until_event(self, obj):
        if obj.is_past:
            return None
        
        now = timezone.now()
        if obj.is_live:
            time_left = obj.end_datetime - now
            return f"Ends in {time_left.seconds // 3600}h {(time_left.seconds % 3600) // 60}m"
        
        time_until = obj.start_datetime - now
        days = time_until.days
        hours = time_until.seconds // 3600
        
        if days > 0:
            return f"In {days} day{'s' if days != 1 else ''}"
        elif hours > 0:
            return f"In {hours} hour{'s' if hours != 1 else ''}"
        else:
            minutes = (time_until.seconds % 3600) // 60
            return f"In {minutes} minute{'s' if minutes != 1 else ''}"

class VirtualProgramDetailSerializer(serializers.ModelSerializer):
    category = ResourceCategorySerializer(read_only=True)
    series = ProgramSeriesListSerializer(read_only=True)
    is_registered = serializers.SerializerMethodField()
    user_registration = serializers.SerializerMethodField()
    related_programs = serializers.SerializerMethodField()
    status_display = serializers.SerializerMethodField()
    time_until_event = serializers.SerializerMethodField()
    spots_remaining = serializers.ReadOnlyField()
    
    class Meta:
        model = VirtualProgram
        fields = ['id', 'title', 'slug', 'description', 'detailed_description',
                 'program_type', 'category', 'series', 'start_datetime', 'end_datetime',
                 'timezone', 'duration_minutes', 'is_recurring', 'recurrence_type',
                 'access_level', 'max_participants', 'registration_required',
                 'registration_deadline', 'tags', 'target_audience', 'host_name',
                 'host_title', 'host_bio', 'host_image_url', 'speakers',
                 'meeting_platform', 'meeting_url', 'meeting_id', 'dial_in_number',
                 'agenda', 'prerequisites', 'materials_url', 'recording_url',
                 'featured_image_url', 'thumbnail_url', 'is_featured', 'is_free',
                 'registration_count', 'attendance_count', 'view_count',
                 'is_registered', 'user_registration', 'related_programs',
                 'status_display', 'time_until_event', 'spots_remaining',
                 'can_register', 'is_upcoming', 'is_live', 'is_past',
                 'created_at', 'updated_at']

    def get_is_registered(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return ProgramRegistration.objects.filter(
                user=request.user, 
                program=obj,
                status__in=['registered', 'attended']
            ).exists()
        return False

    def get_user_registration(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            try:
                registration = ProgramRegistration.objects.get(
                    user=request.user, 
                    program=obj
                )
                return {
                    'id': registration.id,
                    'status': registration.status,
                    'registered_at': registration.registered_at,
                    'registration_notes': registration.registration_notes,
                    'email_reminders': registration.email_reminders,
                    'sms_reminders': registration.sms_reminders
                }
            except ProgramRegistration.DoesNotExist:
                return None
        return None

    def get_related_programs(self, obj):
        # Get related programs from same category or series
        related_query = VirtualProgram.objects.filter(
            status='published',
            start_datetime__gt=timezone.now()
        ).exclude(id=obj.id)
        
        if obj.series:
            related = related_query.filter(series=obj.series)[:3]
        else:
            related = related_query.filter(category=obj.category)[:3]
        
        return VirtualProgramListSerializer(related, many=True, context=self.context).data

    def get_status_display(self, obj):
        if obj.is_live:
            return "Live Now"
        elif obj.is_upcoming:
            return "Upcoming"
        elif obj.is_past:
            return "Completed"
        else:
            return obj.get_status_display()

    def get_time_until_event(self, obj):
        if obj.is_past:
            return None
        
        now = timezone.now()
        if obj.is_live:
            time_left = obj.end_datetime - now
            return f"Ends in {time_left.seconds // 3600}h {(time_left.seconds % 3600) // 60}m"
        
        time_until = obj.start_datetime - now
        days = time_until.days
        hours = time_until.seconds // 3600
        
        if days > 0:
            return f"In {days} day{'s' if days != 1 else ''}"
        elif hours > 0:
            return f"In {hours} hour{'s' if hours != 1 else ''}"
        else:
            minutes = (time_until.seconds % 3600) // 60
            return f"In {minutes} minute{'s' if minutes != 1 else ''}"

class ProgramRegistrationSerializer(serializers.ModelSerializer):
    program = VirtualProgramListSerializer(read_only=True)
    
    class Meta:
        model = ProgramRegistration
        fields = ['id', 'program', 'status', 'registration_notes', 'email_reminders',
                 'sms_reminders', 'joined_at', 'left_at', 'attendance_duration_minutes',
                 'rating', 'feedback', 'registered_at']

class CreateProgramRegistrationSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProgramRegistration
        fields = ['registration_notes', 'email_reminders', 'sms_reminders']

class UpdateProgramRegistrationSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProgramRegistration
        fields = ['registration_notes', 'email_reminders', 'sms_reminders', 'rating', 'feedback']

class ProgramSeriesDetailSerializer(serializers.ModelSerializer):
    category = ResourceCategorySerializer(read_only=True)
    upcoming_programs = serializers.SerializerMethodField()
    is_following = serializers.SerializerMethodField()
    program_count = serializers.ReadOnlyField()
    
    class Meta:
        model = ProgramSeries
        fields = ['id', 'title', 'slug', 'description', 'category', 'host_name',
                 'host_organization', 'series_image_url', 'start_date', 'end_date',
                 'is_featured', 'program_count', 'follower_count', 'upcoming_programs',
                 'is_following', 'created_at']

    def get_upcoming_programs(self, obj):
        upcoming = obj.upcoming_programs[:5]  # Limit to 5 upcoming programs
        return VirtualProgramListSerializer(upcoming, many=True, context=self.context).data

    def get_is_following(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return SeriesFollower.objects.filter(user=request.user, series=obj).exists()
        return False

class SeriesFollowerSerializer(serializers.ModelSerializer):
    series = ProgramSeriesListSerializer(read_only=True)
    
    class Meta:
        model = SeriesFollower
        fields = ['id', 'series', 'notify_new_programs', 'created_at']
# Healthy Recipes Serializers
from .models import RecipeCategory, Recipe, RecipeRating

class RecipeCategorySerializer(serializers.ModelSerializer):
    recipe_count = serializers.SerializerMethodField()
    
    class Meta:
        model = RecipeCategory
        fields = ['id', 'name', 'description', 'slug', 'recipe_count', 'created_at']
    
    def get_recipe_count(self, obj):
        return obj.recipes.filter(is_published=True).count()

class RecipeListSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True)
    category_slug = serializers.CharField(source='category.slug', read_only=True)
    average_rating = serializers.SerializerMethodField()
    rating_count = serializers.SerializerMethodField()
    user_rating = serializers.SerializerMethodField()
    
    class Meta:
        model = Recipe
        fields = ['id', 'title', 'slug', 'description', 'category_name', 'category_slug',
                 'prep_time', 'cook_time', 'total_time', 'servings', 'difficulty', 
                 'meal_type', 'calories_per_serving', 'dietary_restrictions', 
                 'image_url', 'is_featured', 'average_rating', 'rating_count', 
                 'user_rating', 'created_at']
    
    def get_average_rating(self, obj):
        ratings = obj.ratings.all()
        if ratings.exists():
            return round(sum(r.rating for r in ratings) / len(ratings), 1)
        return None
    
    def get_rating_count(self, obj):
        return obj.ratings.count()
    
    def get_user_rating(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            try:
                rating = RecipeRating.objects.get(user=request.user, recipe=obj)
                return rating.rating
            except RecipeRating.DoesNotExist:
                return None
        return None

class RecipeDetailSerializer(serializers.ModelSerializer):
    category = RecipeCategorySerializer(read_only=True)
    ingredients_list = serializers.ReadOnlyField()
    instructions_list = serializers.ReadOnlyField()
    total_time = serializers.ReadOnlyField()
    average_rating = serializers.SerializerMethodField()
    rating_count = serializers.SerializerMethodField()
    user_rating = serializers.SerializerMethodField()
    
    class Meta:
        model = Recipe
        fields = ['id', 'title', 'slug', 'description', 'category', 'prep_time', 
                 'cook_time', 'total_time', 'servings', 'difficulty', 'meal_type',
                 'ingredients', 'ingredients_list', 'instructions', 'instructions_list',
                 'calories_per_serving', 'protein_grams', 'carbs_grams', 'fat_grams',
                 'fiber_grams', 'cancer_benefits', 'dietary_restrictions', 'image_url',
                 'video_url', 'source', 'is_featured', 'average_rating', 'rating_count',
                 'user_rating', 'created_at', 'updated_at']
    
    def get_average_rating(self, obj):
        ratings = obj.ratings.all()
        if ratings.exists():
            return round(sum(r.rating for r in ratings) / len(ratings), 1)
        return None
    
    def get_rating_count(self, obj):
        return obj.ratings.count()
    
    def get_user_rating(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            try:
                rating = RecipeRating.objects.get(user=request.user, recipe=obj)
                return {
                    'rating': rating.rating,
                    'comment': rating.comment,
                    'created_at': rating.created_at
                }
            except RecipeRating.DoesNotExist:
                return None
        return None

class RecipeRatingSerializer(serializers.ModelSerializer):
    user_name = serializers.SerializerMethodField()
    
    class Meta:
        model = RecipeRating
        fields = ['id', 'rating', 'comment', 'user_name', 'created_at']
    
    def get_user_name(self, obj):
        return obj.user.display_name or obj.user.username

class CreateRecipeRatingSerializer(serializers.ModelSerializer):
    class Meta:
        model = RecipeRating
        fields = ['recipe', 'rating', 'comment']
    
    def validate_rating(self, value):
        if value < 1 or value > 5:
            raise serializers.ValidationError("Rating must be between 1 and 5.")
        return value

# Event Management Serializers
from .models import (
    EventCategory, Event, EventRegistration, EventReminder, 
    EventView, EventWishlist
)

class EventCategorySerializer(serializers.ModelSerializer):
    event_count = serializers.SerializerMethodField()

    class Meta:
        model = EventCategory
        fields = ['id', 'name', 'description', 'slug', 'color', 'icon', 
                 'is_active', 'sort_order', 'event_count']

    def get_event_count(self, obj):
        return obj.events.filter(status='published', start_datetime__gte=timezone.now()).count()

class EventListSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True)
    category_color = serializers.CharField(source='category.color', read_only=True)
    is_registered = serializers.SerializerMethodField()
    is_wishlisted = serializers.SerializerMethodField()
    current_cost_display = serializers.SerializerMethodField()
    duration_display = serializers.SerializerMethodField()
    location_display = serializers.SerializerMethodField()
    status_display = serializers.SerializerMethodField()

    class Meta:
        model = Event
        fields = ['id', 'title', 'slug', 'description', 'event_type', 'category_name',
                 'category_color', 'start_datetime', 'end_datetime', 'timezone', 'all_day',
                 'is_virtual', 'location_name', 'location_city', 'location_region',
                 'virtual_meeting_url', 'access_level', 'registration_required', 
                 'registration_deadline', 'max_attendees', 'spots_remaining', 'is_free',
                 'current_cost_display', 'organizer_name', 'organizer_organization',
                 'featured_image_url', 'status', 'status_display', 'is_featured',
                 'registration_count', 'view_count', 'is_registered', 'is_wishlisted',
                 'duration_display', 'location_display', 'is_upcoming', 'is_live',
                 'is_past', 'can_register', 'created_at']

    def get_is_registered(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return EventRegistration.objects.filter(user=request.user, event=obj).exists()
        return False

    def get_is_wishlisted(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return EventWishlist.objects.filter(user=request.user, event=obj).exists()
        return False

    def get_current_cost_display(self, obj):
        if obj.is_free:
            return "Free"
        cost = obj.current_cost
        return f"GHS {cost:.2f}"

    def get_duration_display(self, obj):
        if obj.all_day:
            return "All Day"
        duration = obj.duration_hours
        if duration < 1:
            minutes = int(duration * 60)
            return f"{minutes} minutes"
        elif duration == 1:
            return "1 hour"
        else:
            return f"{duration:.1f} hours"

    def get_location_display(self, obj):
        if obj.is_virtual:
            return "Virtual Event"
        elif obj.location_name:
            if obj.location_city:
                return f"{obj.location_name}, {obj.location_city}"
            return obj.location_name
        elif obj.location_city:
            return f"{obj.location_city}, {obj.location_region or 'Ghana'}"
        return "Location TBA"

    def get_status_display(self, obj):
        if obj.is_cancelled:
            return "Cancelled"
        elif obj.is_past:
            return "Completed"
        elif obj.is_live:
            return "Live Now"
        elif obj.is_upcoming:
            return "Upcoming"
        else:
            return obj.get_status_display()

class EventDetailSerializer(serializers.ModelSerializer):
    category = EventCategorySerializer(read_only=True)
    is_registered = serializers.SerializerMethodField()
    is_wishlisted = serializers.SerializerMethodField()
    user_registration = serializers.SerializerMethodField()
    current_cost_display = serializers.SerializerMethodField()
    duration_display = serializers.SerializerMethodField()
    location_display = serializers.SerializerMethodField()
    status_display = serializers.SerializerMethodField()
    related_events = serializers.SerializerMethodField()
    recent_registrations = serializers.SerializerMethodField()

    class Meta:
        model = Event
        fields = ['id', 'title', 'slug', 'description', 'detailed_description',
                 'event_type', 'category', 'start_datetime', 'end_datetime', 'timezone',
                 'all_day', 'is_recurring', 'recurrence_type', 'recurrence_end_date',
                 'is_virtual', 'location_name', 'location_address', 'location_city',
                 'location_region', 'location_coordinates', 'virtual_meeting_url',
                 'virtual_meeting_id', 'virtual_meeting_password', 'access_level',
                 'registration_required', 'registration_deadline', 'max_attendees',
                 'min_attendees', 'spots_remaining', 'is_free', 'cost', 'early_bird_cost',
                 'early_bird_deadline', 'current_cost_display', 'organizer_name',
                 'organizer_organization', 'organizer_email', 'organizer_phone',
                 'speakers', 'agenda', 'requirements', 'target_audience', 'tags',
                 'featured_image_url', 'gallery_images', 'website_url', 'facebook_event_url',
                 'registration_url', 'status', 'status_display', 'is_featured',
                 'is_cancelled', 'cancellation_reason', 'registration_count',
                 'attendance_count', 'view_count', 'send_reminders', 'reminder_hours',
                 'is_registered', 'is_wishlisted', 'user_registration', 'duration_display',
                 'location_display', 'is_upcoming', 'is_live', 'is_past', 'can_register',
                 'related_events', 'recent_registrations', 'published_at', 'created_at',
                 'updated_at']

    def get_is_registered(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return EventRegistration.objects.filter(user=request.user, event=obj).exists()
        return False

    def get_is_wishlisted(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return EventWishlist.objects.filter(user=request.user, event=obj).exists()
        return False

    def get_user_registration(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            try:
                registration = EventRegistration.objects.get(user=request.user, event=obj)
                return {
                    'id': registration.id,
                    'status': registration.status,
                    'registration_notes': registration.registration_notes,
                    'total_attendees': registration.total_attendees,
                    'registered_at': registration.registered_at,
                    'checked_in_at': registration.checked_in_at,
                    'rating': registration.rating,
                    'feedback': registration.feedback
                }
            except EventRegistration.DoesNotExist:
                return None
        return None

    def get_current_cost_display(self, obj):
        if obj.is_free:
            return "Free"
        cost = obj.current_cost
        return f"GHS {cost:.2f}"

    def get_duration_display(self, obj):
        if obj.all_day:
            return "All Day"
        duration = obj.duration_hours
        if duration < 1:
            minutes = int(duration * 60)
            return f"{minutes} minutes"
        elif duration == 1:
            return "1 hour"
        else:
            return f"{duration:.1f} hours"

    def get_location_display(self, obj):
        if obj.is_virtual:
            return "Virtual Event"
        elif obj.location_name:
            if obj.location_city:
                return f"{obj.location_name}, {obj.location_city}"
            return obj.location_name
        elif obj.location_city:
            return f"{obj.location_city}, {obj.location_region or 'Ghana'}"
        return "Location TBA"

    def get_status_display(self, obj):
        if obj.is_cancelled:
            return "Cancelled"
        elif obj.is_past:
            return "Completed"
        elif obj.is_live:
            return "Live Now"
        elif obj.is_upcoming:
            return "Upcoming"
        else:
            return obj.get_status_display()

    def get_related_events(self, obj):
        # Get related events from same category or with similar tags
        related = Event.objects.filter(
            category=obj.category,
            status='published',
            start_datetime__gte=timezone.now()
        ).exclude(id=obj.id)[:3]
        
        return EventListSerializer(related, many=True, context=self.context).data

    def get_recent_registrations(self, obj):
        # Get recent public registrations (for social proof)
        recent = obj.registrations.filter(
            status__in=['registered', 'confirmed']
        ).select_related('user').order_by('-registered_at')[:5]
        
        return [{
            'user_name': reg.user.display_name or reg.user.username,
            'registered_at': reg.registered_at,
            'total_attendees': reg.total_attendees
        } for reg in recent]

class EventRegistrationSerializer(serializers.ModelSerializer):
    event = EventListSerializer(read_only=True)
    status_display = serializers.SerializerMethodField()
    
    class Meta:
        model = EventRegistration
        fields = ['id', 'event', 'status', 'status_display', 'registration_notes',
                 'contact_name', 'contact_email', 'contact_phone', 'additional_attendees',
                 'total_attendees', 'dietary_requirements', 'accessibility_needs',
                 'amount_paid', 'payment_status', 'payment_reference', 'checked_in_at',
                 'checked_out_at', 'attendance_notes', 'rating', 'feedback',
                 'would_recommend', 'registered_at', 'updated_at']

    def get_status_display(self, obj):
        status_map = {
            'registered': 'Registered',
            'confirmed': 'Confirmed',
            'attended': 'Attended',
            'no_show': 'No Show',
            'cancelled': 'Cancelled',
            'waitlisted': 'Waitlisted'
        }
        return status_map.get(obj.status, obj.status)

class CreateEventRegistrationSerializer(serializers.ModelSerializer):
    class Meta:
        model = EventRegistration
        fields = ['event', 'registration_notes', 'contact_name', 'contact_email',
                 'contact_phone', 'additional_attendees', 'total_attendees',
                 'dietary_requirements', 'accessibility_needs']

    def validate_event(self, value):
        if not value.can_register:
            if value.registration_deadline and timezone.now() > value.registration_deadline:
                raise serializers.ValidationError("Registration deadline has passed.")
            elif value.max_attendees and value.registration_count >= value.max_attendees:
                raise serializers.ValidationError("Event is full.")
            elif not value.is_upcoming:
                raise serializers.ValidationError("Cannot register for past events.")
            else:
                raise serializers.ValidationError("Registration is not available for this event.")
        return value

    def validate_total_attendees(self, value):
        if value < 1:
            raise serializers.ValidationError("Total attendees must be at least 1.")
        return value

    def validate(self, data):
        # Check if user is already registered
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            if EventRegistration.objects.filter(
                user=request.user, 
                event=data['event']
            ).exists():
                raise serializers.ValidationError("You are already registered for this event.")
        
        # Check if there are enough spots
        event = data['event']
        total_attendees = data.get('total_attendees', 1)
        if event.max_attendees:
            available_spots = event.spots_remaining
            if available_spots is not None and total_attendees > available_spots:
                raise serializers.ValidationError(
                    f"Only {available_spots} spots remaining. Cannot register {total_attendees} attendees."
                )
        
        return data

class EventWishlistSerializer(serializers.ModelSerializer):
    event = EventListSerializer(read_only=True)
    
    class Meta:
        model = EventWishlist
        fields = ['id', 'event', 'notes', 'created_at']

class CreateEventWishlistSerializer(serializers.ModelSerializer):
    class Meta:
        model = EventWishlist
        fields = ['event', 'notes']

class EventFeedbackSerializer(serializers.ModelSerializer):
    class Meta:
        model = EventRegistration
        fields = ['rating', 'feedback', 'would_recommend']

    def validate_rating(self, value):
        if value is not None and (value < 1 or value > 5):
            raise serializers.ValidationError("Rating must be between 1 and 5.")
        return value