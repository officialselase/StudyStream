from django.shortcuts import get_object_or_404
from django.db.models import Q, Count, Avg
from rest_framework import generics, status, permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticatedOrReadOnly, IsAuthenticated
from django.utils import timezone
from django.contrib.auth import get_user_model

from .models import (
    ResourceCategory, EducationalResource, ResourceLike, 
    ResourceBookmark, ResourceFeedback, ResourceView,
    ClinicalTrial, TrialInterest, TrialView
)
from .serializers import (
    ResourceCategorySerializer, EducationalResourceListSerializer,
    EducationalResourceDetailSerializer, ResourceLikeSerializer,
    ResourceBookmarkSerializer, ResourceFeedbackSerializer,
    CreateResourceFeedbackSerializer, ClinicalTrialListSerializer,
    ClinicalTrialDetailSerializer, TrialInterestSerializer,
    CreateTrialInterestSerializer
)

User = get_user_model()

class ResourceCategoryListView(generics.ListAPIView):
    """List all active resource categories with subcategories"""
    serializer_class = ResourceCategorySerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        return ResourceCategory.objects.filter(
            is_active=True, 
            parent__isnull=True  # Only top-level categories
        ).prefetch_related('subcategories')

class EducationalResourceListView(generics.ListAPIView):
    """List educational resources with filtering and search"""
    serializer_class = EducationalResourceListSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        queryset = EducationalResource.objects.filter(is_published=True)
        
        # Filter by category
        category_slug = self.request.query_params.get('category')
        if category_slug:
            queryset = queryset.filter(category__slug=category_slug)
        
        # Filter by resource type
        resource_type = self.request.query_params.get('type')
        if resource_type:
            queryset = queryset.filter(resource_type=resource_type)
        
        # Filter by audience
        audience = self.request.query_params.get('audience')
        if audience:
            # Use a more compatible approach for JSON field filtering
            from django.db import connection
            if 'sqlite' in connection.vendor:
                queryset = queryset.extra(
                    where=["json_extract(target_audience, '$') LIKE %s"],
                    params=[f'%"{audience}"%']
                )
            else:
                queryset = queryset.filter(target_audience__contains=[audience])
        
        # Filter by difficulty
        difficulty = self.request.query_params.get('difficulty')
        if difficulty:
            queryset = queryset.filter(difficulty_level=difficulty)
        
        # Search functionality
        search = self.request.query_params.get('search')
        if search:
            queryset = queryset.filter(
                Q(title__icontains=search) |
                Q(description__icontains=search) |
                Q(content__icontains=search) |
                Q(keywords__icontains=search)
            )
        
        # Featured resources first
        featured = self.request.query_params.get('featured')
        if featured == 'true':
            queryset = queryset.filter(is_featured=True)
        
        # Ordering
        ordering = self.request.query_params.get('ordering', '-published_at')
        if ordering == 'popular':
            queryset = queryset.order_by('-view_count', '-like_count')
        elif ordering == 'recent':
            queryset = queryset.order_by('-published_at')
        elif ordering == 'title':
            queryset = queryset.order_by('title')
        else:
            queryset = queryset.order_by(ordering)
        
        return queryset.select_related('category')

class EducationalResourceDetailView(generics.RetrieveAPIView):
    """Get detailed view of a single educational resource"""
    serializer_class = EducationalResourceDetailSerializer
    permission_classes = [permissions.AllowAny]
    lookup_field = 'slug'

    def get_queryset(self):
        return EducationalResource.objects.filter(is_published=True).select_related('category')

    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        
        # Track view
        self.track_view(instance, request)
        
        serializer = self.get_serializer(instance)
        return Response(serializer.data)

    def track_view(self, resource, request):
        """Track resource view for analytics"""
        # Get client IP
        x_forwarded_for = request.META.get('HTTP_X_FORWARDED_FOR')
        if x_forwarded_for:
            ip = x_forwarded_for.split(',')[0]
        else:
            ip = request.META.get('REMOTE_ADDR')
        
        # Create view record
        ResourceView.objects.create(
            resource=resource,
            user=request.user if request.user.is_authenticated else None,
            ip_address=ip,
            user_agent=request.META.get('HTTP_USER_AGENT', '')
        )
        
        # Update view count
        resource.view_count += 1
        resource.save(update_fields=['view_count'])

@api_view(['POST', 'DELETE'])
@permission_classes([IsAuthenticated])
def toggle_resource_like(request, resource_id):
    """Toggle like status for a resource"""
    resource = get_object_or_404(EducationalResource, id=resource_id, is_published=True)
    
    if request.method == 'POST':
        like, created = ResourceLike.objects.get_or_create(
            user=request.user,
            resource=resource
        )
        
        if created:
            # Update like count
            resource.like_count += 1
            resource.save(update_fields=['like_count'])
            return Response({'liked': True, 'like_count': resource.like_count})
        else:
            return Response({'liked': True, 'like_count': resource.like_count})
    
    elif request.method == 'DELETE':
        try:
            like = ResourceLike.objects.get(user=request.user, resource=resource)
            like.delete()
            
            # Update like count
            resource.like_count = max(0, resource.like_count - 1)
            resource.save(update_fields=['like_count'])
            
            return Response({'liked': False, 'like_count': resource.like_count})
        except ResourceLike.DoesNotExist:
            return Response({'liked': False, 'like_count': resource.like_count})

@api_view(['POST', 'DELETE'])
@permission_classes([IsAuthenticated])
def toggle_resource_bookmark(request, resource_id):
    """Toggle bookmark status for a resource"""
    resource = get_object_or_404(EducationalResource, id=resource_id, is_published=True)
    
    if request.method == 'POST':
        bookmark, created = ResourceBookmark.objects.get_or_create(
            user=request.user,
            resource=resource
        )
        return Response({'bookmarked': True})
    
    elif request.method == 'DELETE':
        try:
            bookmark = ResourceBookmark.objects.get(user=request.user, resource=resource)
            bookmark.delete()
            return Response({'bookmarked': False})
        except ResourceBookmark.DoesNotExist:
            return Response({'bookmarked': False})

class UserBookmarksView(generics.ListAPIView):
    """List user's bookmarked resources"""
    serializer_class = ResourceBookmarkSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return ResourceBookmark.objects.filter(user=self.request.user).select_related('resource__category')

@api_view(['POST'])
@permission_classes([IsAuthenticatedOrReadOnly])
def submit_resource_feedback(request, resource_id):
    """Submit feedback for a resource"""
    resource = get_object_or_404(EducationalResource, id=resource_id, is_published=True)
    
    serializer = CreateResourceFeedbackSerializer(data=request.data)
    if serializer.is_valid():
        feedback = serializer.save(
            user=request.user if request.user.is_authenticated else None,
            resource=resource
        )
        
        response_serializer = ResourceFeedbackSerializer(feedback)
        return Response(response_serializer.data, status=status.HTTP_201_CREATED)
    
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class ResourceFeedbackListView(generics.ListAPIView):
    """List feedback for a resource"""
    serializer_class = ResourceFeedbackSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        resource_id = self.kwargs['resource_id']
        return ResourceFeedback.objects.filter(
            resource_id=resource_id
        ).order_by('-created_at')

@api_view(['GET'])
@permission_classes([permissions.AllowAny])
def resource_stats(request):
    """Get overall resource statistics"""
    stats = {
        'total_resources': EducationalResource.objects.filter(is_published=True).count(),
        'total_categories': ResourceCategory.objects.filter(is_active=True).count(),
        'total_views': sum(EducationalResource.objects.filter(is_published=True).values_list('view_count', flat=True)),
        'total_likes': sum(EducationalResource.objects.filter(is_published=True).values_list('like_count', flat=True)),
        'featured_resources': EducationalResource.objects.filter(is_published=True, is_featured=True).count(),
    }
    
    # Most popular resources
    popular_resources = EducationalResource.objects.filter(
        is_published=True
    ).order_by('-view_count')[:5]
    
    stats['popular_resources'] = EducationalResourceListSerializer(
        popular_resources, 
        many=True,
        context={'request': request}
    ).data
    
    return Response(stats)

@api_view(['GET'])
@permission_classes([permissions.AllowAny])
def featured_resources(request):
    """Get featured resources for homepage"""
    featured = EducationalResource.objects.filter(
        is_published=True,
        is_featured=True
    )[:6]
    
    serializer = EducationalResourceListSerializer(
        featured, 
        many=True,
        context={'request': request}
    )
    
    return Response(serializer.data)

@api_view(['POST'])
@permission_classes([permissions.AllowAny])
def track_download(request, resource_id):
    """Track resource download"""
    resource = get_object_or_404(EducationalResource, id=resource_id, is_published=True)
    
    # Update download count
    resource.download_count += 1
    resource.save(update_fields=['download_count'])
    
    return Response({'download_count': resource.download_count})

# Clinical Trials Views
class ClinicalTrialListView(generics.ListAPIView):
    """List clinical trials with filtering and search"""
    serializer_class = ClinicalTrialListSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        queryset = ClinicalTrial.objects.all()
        
        # Filter by status
        status_filter = self.request.query_params.get('status')
        if status_filter:
            queryset = queryset.filter(overall_status=status_filter)
        
        # Filter by phase
        phase = self.request.query_params.get('phase')
        if phase:
            queryset = queryset.filter(phase=phase)
        
        # Filter by study type
        study_type = self.request.query_params.get('study_type')
        if study_type:
            queryset = queryset.filter(study_type=study_type)
        
        # Filter by condition
        condition = self.request.query_params.get('condition')
        if condition:
            from django.db import connection
            if 'sqlite' in connection.vendor:
                queryset = queryset.extra(
                    where=["json_extract(conditions, '$') LIKE %s"],
                    params=[f'%{condition}%']
                )
            else:
                queryset = queryset.filter(conditions__icontains=condition)
        
        # Filter by age eligibility
        age = self.request.query_params.get('age')
        if age:
            try:
                age_num = int(age)
                # Simple age filtering - could be enhanced
                queryset = queryset.filter(
                    Q(minimum_age__isnull=True) | Q(minimum_age__lte=f"{age_num} Years"),
                    Q(maximum_age__isnull=True) | Q(maximum_age__gte=f"{age_num} Years")
                )
            except ValueError:
                pass
        
        # Filter by gender
        gender = self.request.query_params.get('gender')
        if gender and gender.lower() != 'all':
            queryset = queryset.filter(Q(gender='All') | Q(gender=gender))
        
        # Filter by Ghana availability
        ghana_only = self.request.query_params.get('ghana_only')
        if ghana_only == 'true':
            queryset = queryset.filter(is_available_in_ghana=True)
        
        # Search functionality
        search = self.request.query_params.get('search')
        if search:
            queryset = queryset.filter(
                Q(title__icontains=search) |
                Q(brief_title__icontains=search) |
                Q(brief_summary__icontains=search) |
                Q(nct_id__icontains=search)
            )
        
        # Featured trials first
        featured = self.request.query_params.get('featured')
        if featured == 'true':
            queryset = queryset.filter(is_featured=True)
        
        # Recruiting trials first
        recruiting = self.request.query_params.get('recruiting')
        if recruiting == 'true':
            queryset = queryset.filter(overall_status='recruiting')
        
        # Ordering
        ordering = self.request.query_params.get('ordering', '-is_featured')
        if ordering == 'recent':
            queryset = queryset.order_by('-start_date')
        elif ordering == 'popular':
            queryset = queryset.order_by('-view_count')
        elif ordering == 'title':
            queryset = queryset.order_by('title')
        else:
            queryset = queryset.order_by(ordering, '-start_date')
        
        return queryset

class ClinicalTrialDetailView(generics.RetrieveAPIView):
    """Get detailed view of a single clinical trial"""
    serializer_class = ClinicalTrialDetailSerializer
    permission_classes = [permissions.AllowAny]
    lookup_field = 'nct_id'

    def get_queryset(self):
        return ClinicalTrial.objects.all()

    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        
        # Track view
        self.track_view(instance, request)
        
        serializer = self.get_serializer(instance)
        return Response(serializer.data)

    def track_view(self, trial, request):
        """Track trial view for analytics"""
        # Get client IP
        x_forwarded_for = request.META.get('HTTP_X_FORWARDED_FOR')
        if x_forwarded_for:
            ip = x_forwarded_for.split(',')[0]
        else:
            ip = request.META.get('REMOTE_ADDR')
        
        # Create view record
        TrialView.objects.create(
            trial=trial,
            user=request.user if request.user.is_authenticated else None,
            ip_address=ip,
            user_agent=request.META.get('HTTP_USER_AGENT', '')
        )
        
        # Update view count
        trial.view_count += 1
        trial.save(update_fields=['view_count'])

@api_view(['POST', 'DELETE'])
@permission_classes([IsAuthenticated])
def toggle_trial_interest(request, trial_id):
    """Toggle interest status for a clinical trial"""
    trial = get_object_or_404(ClinicalTrial, id=trial_id)
    
    if request.method == 'POST':
        serializer = CreateTrialInterestSerializer(data=request.data)
        if serializer.is_valid():
            interest, created = TrialInterest.objects.get_or_create(
                user=request.user,
                trial=trial,
                defaults={'notes': serializer.validated_data.get('notes', '')}
            )
            
            if not created:
                # Update notes if interest already exists
                interest.notes = serializer.validated_data.get('notes', interest.notes)
                interest.save()
            
            return Response({'interested': True, 'notes': interest.notes})
        else:
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    elif request.method == 'DELETE':
        try:
            interest = TrialInterest.objects.get(user=request.user, trial=trial)
            interest.delete()
            return Response({'interested': False})
        except TrialInterest.DoesNotExist:
            return Response({'interested': False})

class UserTrialInterestsView(generics.ListAPIView):
    """List user's interested clinical trials"""
    serializer_class = TrialInterestSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return TrialInterest.objects.filter(user=self.request.user).select_related('trial')

@api_view(['GET'])
@permission_classes([permissions.AllowAny])
def trial_stats(request):
    """Get clinical trial statistics"""
    stats = {
        'total_trials': ClinicalTrial.objects.count(),
        'recruiting_trials': ClinicalTrial.objects.filter(overall_status='recruiting').count(),
        'ghana_trials': ClinicalTrial.objects.filter(is_available_in_ghana=True).count(),
        'featured_trials': ClinicalTrial.objects.filter(is_featured=True).count(),
        'total_views': sum(ClinicalTrial.objects.values_list('view_count', flat=True)),
    }
    
    # Most viewed trials
    popular_trials = ClinicalTrial.objects.order_by('-view_count')[:5]
    
    stats['popular_trials'] = ClinicalTrialListSerializer(
        popular_trials, 
        many=True,
        context={'request': request}
    ).data
    
    return Response(stats)

@api_view(['GET'])
@permission_classes([permissions.AllowAny])
def featured_trials(request):
    """Get featured clinical trials"""
    featured = ClinicalTrial.objects.filter(is_featured=True)[:6]
    
    serializer = ClinicalTrialListSerializer(
        featured, 
        many=True,
        context={'request': request}
    )
    
    return Response(serializer.data)

@api_view(['GET'])
@permission_classes([permissions.AllowAny])
def recruiting_trials(request):
    """Get currently recruiting trials"""
    recruiting = ClinicalTrial.objects.filter(
        overall_status='recruiting'
    ).order_by('-is_featured', '-start_date')[:10]
    
    serializer = ClinicalTrialListSerializer(
        recruiting, 
        many=True,
        context={'request': request}
    )
    
    return Response(serializer.data)

# Learning Portal Views
from .serializers import (
    LearningCourseListSerializer, LearningCourseDetailSerializer,
    CourseEnrollmentSerializer, LessonProgressSerializer,
    CourseRatingSerializer, CreateCourseRatingSerializer,
    LearningMaterialListSerializer, LearningMaterialDetailSerializer
)

class LearningCourseListView(generics.ListAPIView):
    """List learning courses with filtering and search"""
    serializer_class = LearningCourseListSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        queryset = LearningCourse.objects.filter(status='published')
        
        # Filter by category
        category_slug = self.request.query_params.get('category')
        if category_slug:
            queryset = queryset.filter(category__slug=category_slug)
        
        # Filter by level
        level = self.request.query_params.get('level')
        if level:
            queryset = queryset.filter(level=level)
        
        # Filter by audience
        audience = self.request.query_params.get('audience')
        if audience:
            from django.db import connection
            if 'sqlite' in connection.vendor:
                queryset = queryset.extra(
                    where=["json_extract(target_audience, '$') LIKE %s"],
                    params=[f'%"{audience}"%']
                )
            else:
                queryset = queryset.filter(target_audience__contains=[audience])
        
        # Filter by instructor
        instructor = self.request.query_params.get('instructor')
        if instructor:
            queryset = queryset.filter(instructor_name__icontains=instructor)
        
        # Search functionality
        search = self.request.query_params.get('search')
        if search:
            queryset = queryset.filter(
                Q(title__icontains=search) |
                Q(description__icontains=search) |
                Q(detailed_description__icontains=search) |
                Q(instructor_name__icontains=search)
            )
        
        # Featured courses first
        featured = self.request.query_params.get('featured')
        if featured == 'true':
            queryset = queryset.filter(is_featured=True)
        
        # Free courses only
        free_only = self.request.query_params.get('free_only')
        if free_only == 'true':
            queryset = queryset.filter(is_free=True)
        
        # Ordering
        ordering = self.request.query_params.get('ordering', '-is_featured')
        if ordering == 'popular':
            queryset = queryset.order_by('-enrollment_count', '-average_rating')
        elif ordering == 'recent':
            queryset = queryset.order_by('-published_at')
        elif ordering == 'rating':
            queryset = queryset.order_by('-average_rating', '-enrollment_count')
        elif ordering == 'title':
            queryset = queryset.order_by('title')
        else:
            queryset = queryset.order_by(ordering, '-published_at')
        
        return queryset.select_related('category')

class LearningCourseDetailView(generics.RetrieveAPIView):
    """Get detailed view of a single learning course"""
    serializer_class = LearningCourseDetailSerializer
    permission_classes = [permissions.AllowAny]
    lookup_field = 'slug'

    def get_queryset(self):
        return LearningCourse.objects.filter(status='published').select_related('category').prefetch_related('modules__lessons')

@api_view(['POST', 'DELETE'])
@permission_classes([IsAuthenticated])
def toggle_course_enrollment(request, course_id):
    """Enroll or unenroll from a course"""
    course = get_object_or_404(LearningCourse, id=course_id, status='published')
    
    if request.method == 'POST':
        enrollment, created = CourseEnrollment.objects.get_or_create(
            user=request.user,
            course=course
        )
        
        if created:
            # Update enrollment count
            course.enrollment_count += 1
            course.save(update_fields=['enrollment_count'])
        
        return Response({
            'enrolled': True,
            'enrollment_id': enrollment.id,
            'enrolled_at': enrollment.enrolled_at
        })
    
    elif request.method == 'DELETE':
        try:
            enrollment = CourseEnrollment.objects.get(user=request.user, course=course)
            enrollment.delete()
            
            # Update enrollment count
            course.enrollment_count = max(0, course.enrollment_count - 1)
            course.save(update_fields=['enrollment_count'])
            
            return Response({'enrolled': False})
        except CourseEnrollment.DoesNotExist:
            return Response({'enrolled': False})

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def update_lesson_progress(request, lesson_id):
    """Update progress for a specific lesson"""
    lesson = get_object_or_404(CourseLessson, id=lesson_id, is_published=True)
    
    # Ensure user is enrolled in the course
    try:
        enrollment = CourseEnrollment.objects.get(
            user=request.user, 
            course=lesson.module.course
        )
    except CourseEnrollment.DoesNotExist:
        return Response(
            {'error': 'You must be enrolled in this course to track progress'}, 
            status=status.HTTP_403_FORBIDDEN
        )
    
    # Update lesson progress
    progress, created = LessonProgress.objects.get_or_create(
        user=request.user,
        lesson=lesson,
        enrollment=enrollment
    )
    
    # Update progress data
    completion_percentage = request.data.get('completion_percentage', 0)
    time_spent = request.data.get('time_spent_minutes', 0)
    is_completed = request.data.get('is_completed', False)
    
    progress.completion_percentage = completion_percentage
    progress.time_spent_minutes += time_spent
    progress.is_completed = is_completed
    
    if is_completed and not progress.completed_at:
        progress.completed_at = timezone.now()
    
    if not progress.started_at:
        progress.started_at = timezone.now()
        enrollment.started_at = timezone.now()
        enrollment.save(update_fields=['started_at'])
    
    progress.save()
    
    # Update overall course progress
    update_course_progress(enrollment)
    
    serializer = LessonProgressSerializer(progress)
    return Response(serializer.data)

def update_course_progress(enrollment):
    """Calculate and update overall course progress"""
    course = enrollment.course
    total_lessons = CourseLessson.objects.filter(
        module__course=course,
        module__is_published=True,
        is_published=True,
        is_required=True
    ).count()
    
    if total_lessons == 0:
        return
    
    completed_lessons = LessonProgress.objects.filter(
        enrollment=enrollment,
        lesson__is_required=True,
        is_completed=True
    ).count()
    
    progress_percentage = int((completed_lessons / total_lessons) * 100)
    enrollment.progress_percentage = progress_percentage
    
    # Mark course as completed if all required lessons are done
    if progress_percentage == 100 and not enrollment.completed_at:
        enrollment.completed_at = timezone.now()
        
        # Update course completion count
        course.completion_count += 1
        course.save(update_fields=['completion_count'])
    
    enrollment.last_accessed_at = timezone.now()
    enrollment.save(update_fields=['progress_percentage', 'completed_at', 'last_accessed_at'])

class UserCourseEnrollmentsView(generics.ListAPIView):
    """List user's enrolled courses"""
    serializer_class = CourseEnrollmentSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return CourseEnrollment.objects.filter(
            user=self.request.user
        ).select_related('course__category').order_by('-last_accessed_at')

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def submit_course_rating(request, course_id):
    """Submit or update rating for a course"""
    course = get_object_or_404(LearningCourse, id=course_id, status='published')
    
    # Check if user is enrolled
    if not CourseEnrollment.objects.filter(user=request.user, course=course).exists():
        return Response(
            {'error': 'You must be enrolled in this course to rate it'}, 
            status=status.HTTP_403_FORBIDDEN
        )
    
    serializer = CreateCourseRatingSerializer(data=request.data)
    if serializer.is_valid():
        rating, created = CourseRating.objects.update_or_create(
            user=request.user,
            course=course,
            defaults=serializer.validated_data
        )
        
        # Update course average rating
        update_course_rating(course)
        
        response_serializer = CourseRatingSerializer(rating)
        return Response(response_serializer.data, status=status.HTTP_201_CREATED)
    
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

def update_course_rating(course):
    """Update course average rating"""
    ratings = course.ratings.all()
    if ratings.exists():
        average = sum(r.rating for r in ratings) / len(ratings)
        course.average_rating = round(average, 2)
        course.save(update_fields=['average_rating'])

class LearningMaterialListView(generics.ListAPIView):
    """List learning materials with filtering and search"""
    serializer_class = LearningMaterialListSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        queryset = LearningMaterial.objects.filter(is_published=True)
        
        # Filter by category
        category_slug = self.request.query_params.get('category')
        if category_slug:
            queryset = queryset.filter(category__slug=category_slug)
        
        # Filter by material type
        material_type = self.request.query_params.get('type')
        if material_type:
            queryset = queryset.filter(material_type=material_type)
        
        # Filter by course
        course_slug = self.request.query_params.get('course')
        if course_slug:
            queryset = queryset.filter(course__slug=course_slug)
        
        # Filter by audience
        audience = self.request.query_params.get('audience')
        if audience:
            from django.db import connection
            if 'sqlite' in connection.vendor:
                queryset = queryset.extra(
                    where=["json_extract(target_audience, '$') LIKE %s"],
                    params=[f'%"{audience}"%']
                )
            else:
                queryset = queryset.filter(target_audience__contains=[audience])
        
        # Search functionality
        search = self.request.query_params.get('search')
        if search:
            queryset = queryset.filter(
                Q(title__icontains=search) |
                Q(description__icontains=search) |
                Q(tags__icontains=search)
            )
        
        # Featured materials first
        featured = self.request.query_params.get('featured')
        if featured == 'true':
            queryset = queryset.filter(is_featured=True)
        
        # Ordering
        ordering = self.request.query_params.get('ordering', '-is_featured')
        if ordering == 'popular':
            queryset = queryset.order_by('-download_count', '-view_count')
        elif ordering == 'recent':
            queryset = queryset.order_by('-created_at')
        elif ordering == 'title':
            queryset = queryset.order_by('title')
        else:
            queryset = queryset.order_by(ordering, '-created_at')
        
        return queryset.select_related('category', 'course')

class LearningMaterialDetailView(generics.RetrieveAPIView):
    """Get detailed view of a single learning material"""
    serializer_class = LearningMaterialDetailSerializer
    permission_classes = [permissions.AllowAny]
    lookup_field = 'slug'

    def get_queryset(self):
        return LearningMaterial.objects.filter(is_published=True).select_related('category', 'course')

    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        
        # Check enrollment requirement
        if instance.requires_enrollment and instance.course:
            if not request.user.is_authenticated:
                return Response(
                    {'error': 'Authentication required to access this material'}, 
                    status=status.HTTP_401_UNAUTHORIZED
                )
            
            if not CourseEnrollment.objects.filter(user=request.user, course=instance.course).exists():
                return Response(
                    {'error': 'Course enrollment required to access this material'}, 
                    status=status.HTTP_403_FORBIDDEN
                )
        
        # Track view
        self.track_material_view(instance, request)
        
        serializer = self.get_serializer(instance)
        return Response(serializer.data)

    def track_material_view(self, material, request):
        """Track material view for analytics"""
        # Get client IP
        x_forwarded_for = request.META.get('HTTP_X_FORWARDED_FOR')
        if x_forwarded_for:
            ip = x_forwarded_for.split(',')[0]
        else:
            ip = request.META.get('REMOTE_ADDR')
        
        # Update view count
        material.view_count += 1
        material.save(update_fields=['view_count'])

@api_view(['POST'])
@permission_classes([permissions.AllowAny])
def track_material_download(request, material_id):
    """Track material download"""
    material = get_object_or_404(LearningMaterial, id=material_id, is_published=True)
    
    # Check enrollment requirement
    if material.requires_enrollment and material.course:
        if not request.user.is_authenticated:
            return Response(
                {'error': 'Authentication required to download this material'}, 
                status=status.HTTP_401_UNAUTHORIZED
            )
        
        if not CourseEnrollment.objects.filter(user=request.user, course=material.course).exists():
            return Response(
                {'error': 'Course enrollment required to download this material'}, 
                status=status.HTTP_403_FORBIDDEN
            )
    
    # Get client IP
    x_forwarded_for = request.META.get('HTTP_X_FORWARDED_FOR')
    if x_forwarded_for:
        ip = x_forwarded_for.split(',')[0]
    else:
        ip = request.META.get('REMOTE_ADDR')
    
    # Create download record
    MaterialDownload.objects.create(
        material=material,
        user=request.user if request.user.is_authenticated else None,
        ip_address=ip,
        user_agent=request.META.get('HTTP_USER_AGENT', '')
    )
    
    # Update download count
    material.download_count += 1
    material.save(update_fields=['download_count'])
    
    return Response({'download_count': material.download_count})

@api_view(['GET'])
@permission_classes([permissions.AllowAny])
def learning_portal_stats(request):
    """Get learning portal statistics"""
    stats = {
        'total_courses': LearningCourse.objects.filter(status='published').count(),
        'total_materials': LearningMaterial.objects.filter(is_published=True).count(),
        'total_enrollments': CourseEnrollment.objects.count(),
        'total_completions': CourseEnrollment.objects.filter(completed_at__isnull=False).count(),
        'featured_courses': LearningCourse.objects.filter(status='published', is_featured=True).count(),
        'featured_materials': LearningMaterial.objects.filter(is_published=True, is_featured=True).count(),
    }
    
    # Most popular courses
    popular_courses = LearningCourse.objects.filter(
        status='published'
    ).order_by('-enrollment_count', '-average_rating')[:5]
    
    stats['popular_courses'] = LearningCourseListSerializer(
        popular_courses, 
        many=True,
        context={'request': request}
    ).data
    
    # Most downloaded materials
    popular_materials = LearningMaterial.objects.filter(
        is_published=True
    ).order_by('-download_count')[:5]
    
    stats['popular_materials'] = LearningMaterialListSerializer(
        popular_materials, 
        many=True,
        context={'request': request}
    ).data
    
    return Response(stats)

@api_view(['GET'])
@permission_classes([permissions.AllowAny])
def featured_courses(request):
    """Get featured courses for homepage"""
    featured = LearningCourse.objects.filter(
        status='published',
        is_featured=True
    )[:6]
    
    serializer = LearningCourseListSerializer(
        featured, 
        many=True,
        context={'request': request}
    )
    
    return Response(serializer.data)

@api_view(['GET'])
@permission_classes([permissions.AllowAny])
def featured_materials(request):
    """Get featured learning materials"""
    featured = LearningMaterial.objects.filter(
        is_published=True,
        is_featured=True
    )[:6]
    
    serializer = LearningMaterialListSerializer(
        featured, 
        many=True,
        context={'request': request}
    )
    
    return Response(serializer.data)

# Educational Materials Ordering Views
from .serializers import (
    OrderableMaterialListSerializer, OrderableMaterialDetailSerializer,
    MaterialOrderSerializer, CreateMaterialOrderSerializer,
    MaterialWishlistSerializer, CreateMaterialWishlistSerializer,
    MaterialOrderStatusHistorySerializer
)
from .models import OrderableMaterial, MaterialOrder, MaterialWishlist, MaterialOrderStatusHistory

class OrderableMaterialListView(generics.ListAPIView):
    """List orderable educational materials with filtering and search"""
    serializer_class = OrderableMaterialListSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        queryset = OrderableMaterial.objects.filter(is_published=True)
        
        # Filter by category
        category_slug = self.request.query_params.get('category')
        if category_slug:
            queryset = queryset.filter(category__slug=category_slug)
        
        # Filter by material format
        material_format = self.request.query_params.get('format')
        if material_format:
            queryset = queryset.filter(material_format=material_format)
        
        # Filter by availability
        availability = self.request.query_params.get('availability')
        if availability:
            queryset = queryset.filter(availability_status=availability)
        elif self.request.query_params.get('available_only') == 'true':
            queryset = queryset.filter(
                availability_status__in=['available', 'limited'],
                stock_quantity__gt=0
            )
        
        # Filter by audience
        audience = self.request.query_params.get('audience')
        if audience:
            from django.db import connection
            if 'sqlite' in connection.vendor:
                queryset = queryset.extra(
                    where=["json_extract(target_audience, '$') LIKE %s"],
                    params=[f'%"{audience}"%']
                )
            else:
                queryset = queryset.filter(target_audience__contains=[audience])
        
        # Filter by language
        language = self.request.query_params.get('language')
        if language:
            queryset = queryset.filter(language=language)
        
        # Filter by cost
        cost_filter = self.request.query_params.get('cost')
        if cost_filter == 'free':
            queryset = queryset.filter(is_free=True)
        elif cost_filter == 'paid':
            queryset = queryset.filter(is_free=False)
        
        # Search functionality
        search = self.request.query_params.get('search')
        if search:
            queryset = queryset.filter(
                Q(title__icontains=search) |
                Q(description__icontains=search) |
                Q(detailed_description__icontains=search) |
                Q(tags__icontains=search) |
                Q(keywords__icontains=search) |
                Q(author__icontains=search)
            )
        
        # Featured materials first
        featured = self.request.query_params.get('featured')
        if featured == 'true':
            queryset = queryset.filter(is_featured=True)
        
        # New materials
        new_materials = self.request.query_params.get('new')
        if new_materials == 'true':
            queryset = queryset.filter(is_new=True)
        
        # Ordering
        ordering = self.request.query_params.get('ordering', '-is_featured')
        if ordering == 'popular':
            queryset = queryset.order_by('-order_count', '-view_count')
        elif ordering == 'recent':
            queryset = queryset.order_by('-created_at')
        elif ordering == 'title':
            queryset = queryset.order_by('title')
        elif ordering == 'cost_low':
            queryset = queryset.order_by('unit_cost', 'shipping_cost')
        elif ordering == 'cost_high':
            queryset = queryset.order_by('-unit_cost', '-shipping_cost')
        else:
            queryset = queryset.order_by(ordering, '-created_at')
        
        return queryset.select_related('category')

class OrderableMaterialDetailView(generics.RetrieveAPIView):
    """Get detailed view of a single orderable material"""
    serializer_class = OrderableMaterialDetailSerializer
    permission_classes = [permissions.AllowAny]
    lookup_field = 'slug'

    def get_queryset(self):
        return OrderableMaterial.objects.filter(is_published=True).select_related('category', 'related_resource')

    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        
        # Track view
        self.track_view(instance, request)
        
        serializer = self.get_serializer(instance)
        return Response(serializer.data)

    def track_view(self, material, request):
        """Track material view for analytics"""
        # Update view count
        material.view_count += 1
        material.save(update_fields=['view_count'])

class MaterialOrderListView(generics.ListAPIView):
    """List user's material orders"""
    serializer_class = MaterialOrderSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return MaterialOrder.objects.filter(user=self.request.user).prefetch_related('items__material')

class MaterialOrderDetailView(generics.RetrieveAPIView):
    """Get detailed view of a material order"""
    serializer_class = MaterialOrderSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return MaterialOrder.objects.filter(user=self.request.user).prefetch_related('items__material')

    def get_object(self):
        order_number = self.kwargs.get('order_number')
        return get_object_or_404(self.get_queryset(), order_number=order_number)

class CreateMaterialOrderView(generics.CreateAPIView):
    """Create a new material order"""
    serializer_class = CreateMaterialOrderSerializer
    permission_classes = [IsAuthenticated]

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        if serializer.is_valid():
            order = serializer.save()
            
            # Update material order counts
            for item in order.items.all():
                item.material.order_count += item.quantity
                item.material.save(update_fields=['order_count'])
            
            # Create status history
            MaterialOrderStatusHistory.objects.create(
                order=order,
                new_status='pending',
                notes='Order created'
            )
            
            response_serializer = MaterialOrderSerializer(order, context={'request': request})
            return Response(response_serializer.data, status=status.HTTP_201_CREATED)
        
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def cancel_material_order(request, order_number):
    """Cancel a material order"""
    order = get_object_or_404(
        MaterialOrder, 
        order_number=order_number, 
        user=request.user
    )
    
    if not order.can_be_cancelled:
        return Response(
            {'error': f'Order cannot be cancelled. Current status: {order.status}'}, 
            status=status.HTTP_400_BAD_REQUEST
        )
    
    # Update order status
    previous_status = order.status
    order.status = 'cancelled'
    order.save(update_fields=['status'])
    
    # Create status history
    MaterialOrderStatusHistory.objects.create(
        order=order,
        previous_status=previous_status,
        new_status='cancelled',
        changed_by=request.user,
        notes='Order cancelled by user'
    )
    
    return Response({'message': 'Order cancelled successfully'})

class MaterialWishlistView(generics.ListAPIView):
    """List user's material wishlist"""
    serializer_class = MaterialWishlistSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return MaterialWishlist.objects.filter(user=self.request.user).select_related('material__category')

@api_view(['POST', 'DELETE'])
@permission_classes([IsAuthenticated])
def toggle_material_wishlist(request, material_id):
    """Add or remove material from wishlist"""
    material = get_object_or_404(OrderableMaterial, id=material_id, is_published=True)
    
    if request.method == 'POST':
        serializer = CreateMaterialWishlistSerializer(data=request.data)
        if serializer.is_valid():
            wishlist_item, created = MaterialWishlist.objects.get_or_create(
                user=request.user,
                material=material,
                defaults={
                    'quantity': serializer.validated_data.get('quantity', 1),
                    'notes': serializer.validated_data.get('notes', '')
                }
            )
            
            if not created:
                # Update existing wishlist item
                wishlist_item.quantity = serializer.validated_data.get('quantity', wishlist_item.quantity)
                wishlist_item.notes = serializer.validated_data.get('notes', wishlist_item.notes)
                wishlist_item.save()
            
            return Response({'wishlisted': True, 'quantity': wishlist_item.quantity})
        else:
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    elif request.method == 'DELETE':
        try:
            wishlist_item = MaterialWishlist.objects.get(user=request.user, material=material)
            wishlist_item.delete()
            return Response({'wishlisted': False})
        except MaterialWishlist.DoesNotExist:
            return Response({'wishlisted': False})

@api_view(['GET'])
@permission_classes([permissions.AllowAny])
def material_catalog_stats(request):
    """Get material catalog statistics"""
    stats = {
        'total_materials': OrderableMaterial.objects.filter(is_published=True).count(),
        'available_materials': OrderableMaterial.objects.filter(
            is_published=True, 
            availability_status__in=['available', 'limited'],
            stock_quantity__gt=0
        ).count(),
        'free_materials': OrderableMaterial.objects.filter(is_published=True, is_free=True).count(),
        'featured_materials': OrderableMaterial.objects.filter(is_published=True, is_featured=True).count(),
        'new_materials': OrderableMaterial.objects.filter(is_published=True, is_new=True).count(),
        'total_orders': MaterialOrder.objects.count(),
        'pending_orders': MaterialOrder.objects.filter(status='pending').count(),
    }
    
    # Most popular materials
    popular_materials = OrderableMaterial.objects.filter(
        is_published=True
    ).order_by('-order_count', '-view_count')[:5]
    
    stats['popular_materials'] = OrderableMaterialListSerializer(
        popular_materials, 
        many=True,
        context={'request': request}
    ).data
    
    # Material formats breakdown
    from django.db.models import Count
    format_stats = OrderableMaterial.objects.filter(
        is_published=True
    ).values('material_format').annotate(
        count=Count('id')
    ).order_by('-count')
    
    stats['format_breakdown'] = list(format_stats)
    
    return Response(stats)

@api_view(['GET'])
@permission_classes([permissions.AllowAny])
def featured_orderable_materials(request):
    """Get featured orderable materials"""
    featured = OrderableMaterial.objects.filter(
        is_published=True,
        is_featured=True,
        availability_status__in=['available', 'limited']
    )[:6]
    
    serializer = OrderableMaterialListSerializer(
        featured, 
        many=True,
        context={'request': request}
    )
    
    return Response(serializer.data)

@api_view(['GET'])
@permission_classes([permissions.AllowAny])
def new_orderable_materials(request):
    """Get new orderable materials"""
    new_materials = OrderableMaterial.objects.filter(
        is_published=True,
        is_new=True,
        availability_status__in=['available', 'limited']
    ).order_by('-created_at')[:8]
    
    serializer = OrderableMaterialListSerializer(
        new_materials, 
        many=True,
        context={'request': request}
    )
    
    return Response(serializer.data)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def order_status_history(request, order_number):
    """Get status history for an order"""
    order = get_object_or_404(
        MaterialOrder, 
        order_number=order_number, 
        user=request.user
    )
    
    history = order.status_history.all()
    serializer = MaterialOrderStatusHistorySerializer(history, many=True)
    
    return Response(serializer.data)

# Virtual Programs Views
from .serializers import (
    VirtualProgramListSerializer, VirtualProgramDetailSerializer,
    ProgramRegistrationSerializer, CreateProgramRegistrationSerializer,
    UpdateProgramRegistrationSerializer, ProgramSeriesListSerializer,
    ProgramSeriesDetailSerializer, SeriesFollowerSerializer
)
from .models import VirtualProgram, ProgramRegistration, ProgramSeries, SeriesFollower

class VirtualProgramListView(generics.ListAPIView):
    """List virtual programs with filtering and search"""
    serializer_class = VirtualProgramListSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        queryset = VirtualProgram.objects.filter(status='published')
        
        # Filter by program type
        program_type = self.request.query_params.get('type')
        if program_type:
            queryset = queryset.filter(program_type=program_type)
        
        # Filter by category
        category_slug = self.request.query_params.get('category')
        if category_slug:
            queryset = queryset.filter(category__slug=category_slug)
        
        # Filter by series
        series_slug = self.request.query_params.get('series')
        if series_slug:
            queryset = queryset.filter(series__slug=series_slug)
        
        # Filter by time period
        time_filter = self.request.query_params.get('time')
        now = timezone.now()
        
        if time_filter == 'upcoming':
            queryset = queryset.filter(start_datetime__gt=now)
        elif time_filter == 'live':
            queryset = queryset.filter(start_datetime__lte=now, end_datetime__gt=now)
        elif time_filter == 'past':
            queryset = queryset.filter(end_datetime__lt=now)
        elif time_filter == 'today':
            today_start = now.replace(hour=0, minute=0, second=0, microsecond=0)
            today_end = today_start + timezone.timedelta(days=1)
            queryset = queryset.filter(start_datetime__range=[today_start, today_end])
        elif time_filter == 'this_week':
            week_start = now - timezone.timedelta(days=now.weekday())
            week_start = week_start.replace(hour=0, minute=0, second=0, microsecond=0)
            week_end = week_start + timezone.timedelta(days=7)
            queryset = queryset.filter(start_datetime__range=[week_start, week_end])
        elif time_filter == 'this_month':
            month_start = now.replace(day=1, hour=0, minute=0, second=0, microsecond=0)
            if month_start.month == 12:
                month_end = month_start.replace(year=month_start.year + 1, month=1)
            else:
                month_end = month_start.replace(month=month_start.month + 1)
            queryset = queryset.filter(start_datetime__range=[month_start, month_end])
        
        # Filter by access level
        access_level = self.request.query_params.get('access')
        if access_level:
            queryset = queryset.filter(access_level=access_level)
        
        # Filter by audience
        audience = self.request.query_params.get('audience')
        if audience:
            from django.db import connection
            if 'sqlite' in connection.vendor:
                queryset = queryset.extra(
                    where=["json_extract(target_audience, '$') LIKE %s"],
                    params=[f'%"{audience}"%']
                )
            else:
                queryset = queryset.filter(target_audience__contains=[audience])
        
        # Filter by host
        host = self.request.query_params.get('host')
        if host:
            queryset = queryset.filter(host_name__icontains=host)
        
        # Filter by registration availability
        can_register = self.request.query_params.get('can_register')
        if can_register == 'true':
            queryset = queryset.filter(
                registration_required=True,
                start_datetime__gt=now
            )
            # Additional filtering for registration deadline and capacity
            queryset = [p for p in queryset if p.can_register]
        
        # Search functionality
        search = self.request.query_params.get('search')
        if search:
            queryset = queryset.filter(
                Q(title__icontains=search) |
                Q(description__icontains=search) |
                Q(detailed_description__icontains=search) |
                Q(host_name__icontains=search) |
                Q(tags__icontains=search)
            )
        
        # Featured programs first
        featured = self.request.query_params.get('featured')
        if featured == 'true':
            queryset = queryset.filter(is_featured=True)
        
        # Free programs only
        free_only = self.request.query_params.get('free_only')
        if free_only == 'true':
            queryset = queryset.filter(is_free=True)
        
        # Ordering
        ordering = self.request.query_params.get('ordering', 'start_datetime')
        if ordering == 'popular':
            queryset = queryset.order_by('-registration_count', '-view_count')
        elif ordering == 'recent':
            queryset = queryset.order_by('-created_at')
        elif ordering == 'title':
            queryset = queryset.order_by('title')
        elif ordering == 'date_desc':
            queryset = queryset.order_by('-start_datetime')
        else:
            queryset = queryset.order_by(ordering)
        
        return queryset.select_related('category', 'series')

class VirtualProgramDetailView(generics.RetrieveAPIView):
    """Get detailed view of a single virtual program"""
    serializer_class = VirtualProgramDetailSerializer
    permission_classes = [permissions.AllowAny]
    lookup_field = 'slug'

    def get_queryset(self):
        return VirtualProgram.objects.filter(status='published').select_related('category', 'series')

    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        
        # Track view
        self.track_view(instance, request)
        
        serializer = self.get_serializer(instance)
        return Response(serializer.data)

    def track_view(self, program, request):
        """Track program view for analytics"""
        # Update view count
        program.view_count += 1
        program.save(update_fields=['view_count'])

@api_view(['POST', 'DELETE'])
@permission_classes([IsAuthenticated])
def toggle_program_registration(request, program_id):
    """Register or unregister from a virtual program"""
    program = get_object_or_404(VirtualProgram, id=program_id, status='published')
    
    if request.method == 'POST':
        # Check if user can register
        if not program.can_register:
            reasons = []
            if not program.registration_required:
                reasons.append("Registration not required for this program")
            if program.registration_deadline and timezone.now() > program.registration_deadline:
                reasons.append("Registration deadline has passed")
            if program.max_participants and program.registration_count >= program.max_participants:
                reasons.append("Program is full")
            if not program.is_upcoming:
                reasons.append("Program has already started or ended")
            
            return Response(
                {'error': 'Cannot register for this program', 'reasons': reasons}, 
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Check if already registered
        if ProgramRegistration.objects.filter(
            user=request.user, 
            program=program,
            status__in=['registered', 'attended']
        ).exists():
            return Response(
                {'error': 'Already registered for this program'}, 
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Create registration
        serializer = CreateProgramRegistrationSerializer(data=request.data)
        if serializer.is_valid():
            registration = serializer.save(
                user=request.user,
                program=program
            )
            
            # Update registration count
            program.registration_count += 1
            program.save(update_fields=['registration_count'])
            
            # Schedule reminders if enabled
            # Note: Reminder scheduling would be implemented with a task queue like Celery
            # if program.send_reminders and program.reminder_hours:
            #     schedule_program_reminders(registration.id)
            
            response_serializer = ProgramRegistrationSerializer(registration)
            return Response(response_serializer.data, status=status.HTTP_201_CREATED)
        else:
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    elif request.method == 'DELETE':
        try:
            registration = ProgramRegistration.objects.get(
                user=request.user, 
                program=program,
                status__in=['registered', 'attended']
            )
            
            # Check if cancellation is allowed (e.g., not too close to start time)
            hours_until_start = (program.start_datetime - timezone.now()).total_seconds() / 3600
            if hours_until_start < 2:  # Can't cancel within 2 hours of start
                return Response(
                    {'error': 'Cannot cancel registration within 2 hours of program start'}, 
                    status=status.HTTP_400_BAD_REQUEST
                )
            
            registration.status = 'cancelled'
            registration.save()
            
            # Update registration count
            program.registration_count = max(0, program.registration_count - 1)
            program.save(update_fields=['registration_count'])
            
            return Response({'message': 'Registration cancelled successfully'})
        except ProgramRegistration.DoesNotExist:
            return Response({'error': 'Not registered for this program'}, status=status.HTTP_404_NOT_FOUND)

@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_program_registration(request, registration_id):
    """Update program registration details"""
    registration = get_object_or_404(
        ProgramRegistration, 
        id=registration_id, 
        user=request.user
    )
    
    serializer = UpdateProgramRegistrationSerializer(registration, data=request.data, partial=True)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)
    
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class UserProgramRegistrationsView(generics.ListAPIView):
    """List user's program registrations"""
    serializer_class = ProgramRegistrationSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        status_filter = self.request.query_params.get('status')
        queryset = ProgramRegistration.objects.filter(user=self.request.user)
        
        if status_filter:
            queryset = queryset.filter(status=status_filter)
        
        # Filter by time
        time_filter = self.request.query_params.get('time')
        now = timezone.now()
        
        if time_filter == 'upcoming':
            queryset = queryset.filter(program__start_datetime__gt=now)
        elif time_filter == 'past':
            queryset = queryset.filter(program__end_datetime__lt=now)
        
        return queryset.select_related('program__category', 'program__series').order_by('-registered_at')

class ProgramSeriesListView(generics.ListAPIView):
    """List program series with filtering and search"""
    serializer_class = ProgramSeriesListSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        queryset = ProgramSeries.objects.filter(is_active=True)
        
        # Filter by category
        category_slug = self.request.query_params.get('category')
        if category_slug:
            queryset = queryset.filter(category__slug=category_slug)
        
        # Search functionality
        search = self.request.query_params.get('search')
        if search:
            queryset = queryset.filter(
                Q(title__icontains=search) |
                Q(description__icontains=search) |
                Q(host_name__icontains=search) |
                Q(host_organization__icontains=search)
            )
        
        # Featured series first
        featured = self.request.query_params.get('featured')
        if featured == 'true':
            queryset = queryset.filter(is_featured=True)
        
        # Ordering
        ordering = self.request.query_params.get('ordering', '-is_featured')
        if ordering == 'popular':
            queryset = queryset.order_by('-follower_count')
        elif ordering == 'recent':
            queryset = queryset.order_by('-start_date')
        elif ordering == 'title':
            queryset = queryset.order_by('title')
        else:
            queryset = queryset.order_by(ordering, '-start_date')
        
        return queryset.select_related('category')

class ProgramSeriesDetailView(generics.RetrieveAPIView):
    """Get detailed view of a program series"""
    serializer_class = ProgramSeriesDetailSerializer
    permission_classes = [permissions.AllowAny]
    lookup_field = 'slug'

    def get_queryset(self):
        return ProgramSeries.objects.filter(is_active=True).select_related('category')

@api_view(['POST', 'DELETE'])
@permission_classes([IsAuthenticated])
def toggle_series_follow(request, series_id):
    """Follow or unfollow a program series"""
    series = get_object_or_404(ProgramSeries, id=series_id, is_active=True)
    
    if request.method == 'POST':
        follower, created = SeriesFollower.objects.get_or_create(
            user=request.user,
            series=series,
            defaults={'notify_new_programs': request.data.get('notify_new_programs', True)}
        )
        
        if created:
            # Update follower count
            series.follower_count += 1
            series.save(update_fields=['follower_count'])
        
        return Response({
            'following': True,
            'notify_new_programs': follower.notify_new_programs
        })
    
    elif request.method == 'DELETE':
        try:
            follower = SeriesFollower.objects.get(user=request.user, series=series)
            follower.delete()
            
            # Update follower count
            series.follower_count = max(0, series.follower_count - 1)
            series.save(update_fields=['follower_count'])
            
            return Response({'following': False})
        except SeriesFollower.DoesNotExist:
            return Response({'following': False})

class UserSeriesFollowsView(generics.ListAPIView):
    """List series followed by user"""
    serializer_class = SeriesFollowerSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return SeriesFollower.objects.filter(user=self.request.user).select_related('series__category')

@api_view(['GET'])
@permission_classes([permissions.AllowAny])
def virtual_programs_stats(request):
    """Get virtual programs statistics"""
    now = timezone.now()
    
    stats = {
        'total_programs': VirtualProgram.objects.filter(status='published').count(),
        'upcoming_programs': VirtualProgram.objects.filter(
            status='published', 
            start_datetime__gt=now
        ).count(),
        'live_programs': VirtualProgram.objects.filter(
            status='published',
            start_datetime__lte=now,
            end_datetime__gt=now
        ).count(),
        'total_registrations': ProgramRegistration.objects.filter(
            status__in=['registered', 'attended']
        ).count(),
        'total_series': ProgramSeries.objects.filter(is_active=True).count(),
        'featured_programs': VirtualProgram.objects.filter(
            status='published', 
            is_featured=True
        ).count(),
    }
    
    # Most popular programs
    popular_programs = VirtualProgram.objects.filter(
        status='published'
    ).order_by('-registration_count', '-view_count')[:5]
    
    stats['popular_programs'] = VirtualProgramListSerializer(
        popular_programs, 
        many=True,
        context={'request': request}
    ).data
    
    # Program type breakdown
    from django.db.models import Count
    type_stats = VirtualProgram.objects.filter(
        status='published'
    ).values('program_type').annotate(
        count=Count('id')
    ).order_by('-count')
    
    stats['type_breakdown'] = list(type_stats)
    
    return Response(stats)

@api_view(['GET'])
@permission_classes([permissions.AllowAny])
def featured_virtual_programs(request):
    """Get featured virtual programs"""
    featured = VirtualProgram.objects.filter(
        status='published',
        is_featured=True,
        start_datetime__gt=timezone.now()
    ).order_by('start_datetime')[:6]
    
    serializer = VirtualProgramListSerializer(
        featured, 
        many=True,
        context={'request': request}
    )
    
    return Response(serializer.data)

@api_view(['GET'])
@permission_classes([permissions.AllowAny])
def upcoming_virtual_programs(request):
    """Get upcoming virtual programs"""
    upcoming = VirtualProgram.objects.filter(
        status='published',
        start_datetime__gt=timezone.now()
    ).order_by('start_datetime')[:10]
    
    serializer = VirtualProgramListSerializer(
        upcoming, 
        many=True,
        context={'request': request}
    )
    
    return Response(serializer.data)

@api_view(['GET'])
@permission_classes([permissions.AllowAny])
def live_virtual_programs(request):
    """Get currently live virtual programs"""
    now = timezone.now()
    live = VirtualProgram.objects.filter(
        status='published',
        start_datetime__lte=now,
        end_datetime__gt=now
    ).order_by('start_datetime')
    
    serializer = VirtualProgramListSerializer(
        live, 
        many=True,
        context={'request': request}
    )
    
    return Response(serializer.data)

# Healthy Recipes Views
from .serializers import (
    RecipeCategorySerializer, RecipeListSerializer, RecipeDetailSerializer,
    RecipeRatingSerializer, CreateRecipeRatingSerializer
)
from .models import RecipeCategory, Recipe, RecipeRating

class RecipeCategoryListView(generics.ListAPIView):
    """List all recipe categories"""
    serializer_class = RecipeCategorySerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        return RecipeCategory.objects.all().order_by('name')

class RecipeListView(generics.ListAPIView):
    """List recipes with filtering and search"""
    serializer_class = RecipeListSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        queryset = Recipe.objects.filter(is_published=True)
        
        # Filter by category
        category_slug = self.request.query_params.get('category')
        if category_slug:
            queryset = queryset.filter(category__slug=category_slug)
        
        # Filter by meal type
        meal_type = self.request.query_params.get('meal_type')
        if meal_type:
            queryset = queryset.filter(meal_type=meal_type)
        
        # Filter by difficulty
        difficulty = self.request.query_params.get('difficulty')
        if difficulty:
            queryset = queryset.filter(difficulty=difficulty)
        
        # Search functionality
        search = self.request.query_params.get('search')
        if search:
            queryset = queryset.filter(
                Q(title__icontains=search) |
                Q(description__icontains=search) |
                Q(ingredients__icontains=search) |
                Q(cancer_benefits__icontains=search)
            )
        
        # Featured recipes first
        featured = self.request.query_params.get('featured')
        if featured == 'true':
            queryset = queryset.filter(is_featured=True)
        
        return queryset.select_related('category').order_by('-is_featured', '-created_at')

class RecipeDetailView(generics.RetrieveAPIView):
    """Get detailed view of a single recipe"""
    serializer_class = RecipeDetailSerializer
    permission_classes = [permissions.AllowAny]
    lookup_field = 'slug'

    def get_queryset(self):
        return Recipe.objects.filter(is_published=True).select_related('category')

class RecipeRatingListView(generics.ListAPIView):
    """List ratings for a recipe"""
    serializer_class = RecipeRatingSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        recipe_id = self.kwargs['recipe_id']
        return RecipeRating.objects.filter(
            recipe_id=recipe_id
        ).select_related('user').order_by('-created_at')

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def submit_recipe_rating(request, recipe_id):
    """Submit or update rating for a recipe"""
    recipe = get_object_or_404(Recipe, id=recipe_id, is_published=True)
    
    serializer = CreateRecipeRatingSerializer(data=request.data)
    if serializer.is_valid():
        rating, created = RecipeRating.objects.update_or_create(
            user=request.user,
            recipe=recipe,
            defaults={
                'rating': serializer.validated_data['rating'],
                'comment': serializer.validated_data.get('comment', '')
            }
        )
        
        response_serializer = RecipeRatingSerializer(rating)
        status_code = status.HTTP_201_CREATED if created else status.HTTP_200_OK
        return Response(response_serializer.data, status=status_code)
    
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_recipe_rating(request, recipe_id):
    """Delete user's rating for a recipe"""
    recipe = get_object_or_404(Recipe, id=recipe_id, is_published=True)
    
    try:
        rating = RecipeRating.objects.get(user=request.user, recipe=recipe)
        rating.delete()
        return Response({'message': 'Rating deleted successfully'})
    except RecipeRating.DoesNotExist:
        return Response({'error': 'Rating not found'}, status=status.HTTP_404_NOT_FOUND)

# Event Management Views
from .models import EventCategory, Event, EventRegistration, EventWishlist, EventView
from .serializers import (
    EventCategorySerializer, EventListSerializer, EventDetailSerializer,
    EventRegistrationSerializer, CreateEventRegistrationSerializer,
    EventWishlistSerializer, CreateEventWishlistSerializer, EventFeedbackSerializer
)

class EventCategoryListView(generics.ListAPIView):
    """List all active event categories"""
    serializer_class = EventCategorySerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        return EventCategory.objects.filter(is_active=True).order_by('sort_order', 'name')

class EventListView(generics.ListAPIView):
    """List events with filtering and search"""
    serializer_class = EventListSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        queryset = Event.objects.filter(status='published')
        
        # Filter by category
        category_slug = self.request.query_params.get('category')
        if category_slug:
            queryset = queryset.filter(category__slug=category_slug)
        
        # Filter by event type
        event_type = self.request.query_params.get('type')
        if event_type:
            queryset = queryset.filter(event_type=event_type)
        
        # Filter by time period
        time_filter = self.request.query_params.get('time')
        now = timezone.now()
        
        if time_filter == 'upcoming':
            queryset = queryset.filter(start_datetime__gte=now)
        elif time_filter == 'past':
            queryset = queryset.filter(end_datetime__lt=now)
        elif time_filter == 'today':
            today_start = now.replace(hour=0, minute=0, second=0, microsecond=0)
            today_end = today_start + timezone.timedelta(days=1)
            queryset = queryset.filter(
                start_datetime__gte=today_start,
                start_datetime__lt=today_end
            )
        elif time_filter == 'this_week':
            week_start = now - timezone.timedelta(days=now.weekday())
            week_start = week_start.replace(hour=0, minute=0, second=0, microsecond=0)
            week_end = week_start + timezone.timedelta(days=7)
            queryset = queryset.filter(
                start_datetime__gte=week_start,
                start_datetime__lt=week_end
            )
        elif time_filter == 'this_month':
            month_start = now.replace(day=1, hour=0, minute=0, second=0, microsecond=0)
            if now.month == 12:
                month_end = month_start.replace(year=now.year + 1, month=1)
            else:
                month_end = month_start.replace(month=now.month + 1)
            queryset = queryset.filter(
                start_datetime__gte=month_start,
                start_datetime__lt=month_end
            )
        
        # Filter by location type
        location_type = self.request.query_params.get('location')
        if location_type == 'virtual':
            queryset = queryset.filter(is_virtual=True)
        elif location_type == 'in_person':
            queryset = queryset.filter(is_virtual=False)
        
        # Filter by region (for in-person events)
        region = self.request.query_params.get('region')
        if region:
            queryset = queryset.filter(location_region__icontains=region)
        
        # Filter by cost
        cost_filter = self.request.query_params.get('cost')
        if cost_filter == 'free':
            queryset = queryset.filter(is_free=True)
        elif cost_filter == 'paid':
            queryset = queryset.filter(is_free=False)
        
        # Search functionality
        search = self.request.query_params.get('search')
        if search:
            queryset = queryset.filter(
                Q(title__icontains=search) |
                Q(description__icontains=search) |
                Q(organizer_name__icontains=search) |
                Q(tags__icontains=search)
            )
        
        # Filter by access level
        access_level = self.request.query_params.get('access')
        if access_level:
            queryset = queryset.filter(access_level=access_level)
        
        # Show only events user can register for
        registerable_only = self.request.query_params.get('registerable')
        if registerable_only == 'true':
            queryset = queryset.filter(
                registration_required=True,
                start_datetime__gte=now
            )
            # Additional filtering for registration availability would need to be done in Python
            # due to the complexity of the can_register property
        
        # Featured events first
        featured = self.request.query_params.get('featured')
        if featured == 'true':
            queryset = queryset.filter(is_featured=True)
        
        return queryset.select_related('category').order_by('-is_featured', 'start_datetime')

class EventDetailView(generics.RetrieveAPIView):
    """Get detailed view of a single event"""
    serializer_class = EventDetailSerializer
    permission_classes = [permissions.AllowAny]
    lookup_field = 'slug'

    def get_queryset(self):
        return Event.objects.filter(status='published').select_related('category')

    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        
        # Track view
        if request.user.is_authenticated:
            EventView.objects.get_or_create(
                event=instance,
                user=request.user,
                defaults={
                    'ip_address': request.META.get('REMOTE_ADDR', ''),
                    'user_agent': request.META.get('HTTP_USER_AGENT', '')
                }
            )
        else:
            EventView.objects.create(
                event=instance,
                ip_address=request.META.get('REMOTE_ADDR', ''),
                user_agent=request.META.get('HTTP_USER_AGENT', '')
            )
        
        # Increment view count
        instance.view_count += 1
        instance.save(update_fields=['view_count'])
        
        serializer = self.get_serializer(instance)
        return Response(serializer.data)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def register_for_event(request, event_slug):
    """Register user for an event"""
    try:
        event = Event.objects.get(slug=event_slug, status='published')
    except Event.DoesNotExist:
        return Response({'error': 'Event not found'}, status=status.HTTP_404_NOT_FOUND)
    
    # Check if user is already registered
    if EventRegistration.objects.filter(user=request.user, event=event).exists():
        return Response({'error': 'Already registered for this event'}, status=status.HTTP_400_BAD_REQUEST)
    
    serializer = CreateEventRegistrationSerializer(data=request.data, context={'request': request})
    if serializer.is_valid():
        registration = serializer.save(user=request.user, event=event)
        
        # Update event registration count
        event.registration_count = event.registrations.count()
        event.save(update_fields=['registration_count'])
        
        response_serializer = EventRegistrationSerializer(registration, context={'request': request})
        return Response(response_serializer.data, status=status.HTTP_201_CREATED)
    
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def cancel_event_registration(request, event_slug):
    """Cancel user's event registration"""
    try:
        event = Event.objects.get(slug=event_slug, status='published')
        registration = EventRegistration.objects.get(user=request.user, event=event)
    except Event.DoesNotExist:
        return Response({'error': 'Event not found'}, status=status.HTTP_404_NOT_FOUND)
    except EventRegistration.DoesNotExist:
        return Response({'error': 'Registration not found'}, status=status.HTTP_404_NOT_FOUND)
    
    # Check if cancellation is allowed
    if registration.status in ['attended', 'no_show']:
        return Response({'error': 'Cannot cancel registration after attendance'}, status=status.HTTP_400_BAD_REQUEST)
    
    # Update status instead of deleting to maintain records
    registration.status = 'cancelled'
    registration.save(update_fields=['status', 'updated_at'])
    
    # Update event registration count
    event.registration_count = event.registrations.exclude(status='cancelled').count()
    event.save(update_fields=['registration_count'])
    
    return Response({'message': 'Registration cancelled successfully'})

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_event_to_wishlist(request, event_slug):
    """Add event to user's wishlist"""
    try:
        event = Event.objects.get(slug=event_slug, status='published')
    except Event.DoesNotExist:
        return Response({'error': 'Event not found'}, status=status.HTTP_404_NOT_FOUND)
    
    serializer = CreateEventWishlistSerializer(data={'event': event.id, **request.data})
    if serializer.is_valid():
        wishlist_item, created = EventWishlist.objects.get_or_create(
            user=request.user,
            event=event,
            defaults={'notes': serializer.validated_data.get('notes', '')}
        )
        
        if created:
            response_serializer = EventWishlistSerializer(wishlist_item, context={'request': request})
            return Response(response_serializer.data, status=status.HTTP_201_CREATED)
        else:
            return Response({'message': 'Event already in wishlist'}, status=status.HTTP_200_OK)
    
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def remove_event_from_wishlist(request, event_slug):
    """Remove event from user's wishlist"""
    try:
        event = Event.objects.get(slug=event_slug, status='published')
        wishlist_item = EventWishlist.objects.get(user=request.user, event=event)
        wishlist_item.delete()
        return Response({'message': 'Event removed from wishlist'})
    except Event.DoesNotExist:
        return Response({'error': 'Event not found'}, status=status.HTTP_404_NOT_FOUND)
    except EventWishlist.DoesNotExist:
        return Response({'error': 'Event not in wishlist'}, status=status.HTTP_404_NOT_FOUND)

class UserEventRegistrationsView(generics.ListAPIView):
    """List user's event registrations"""
    serializer_class = EventRegistrationSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        status_filter = self.request.query_params.get('status')
        queryset = EventRegistration.objects.filter(user=self.request.user)
        
        if status_filter:
            queryset = queryset.filter(status=status_filter)
        
        time_filter = self.request.query_params.get('time')
        now = timezone.now()
        
        if time_filter == 'upcoming':
            queryset = queryset.filter(event__start_datetime__gte=now)
        elif time_filter == 'past':
            queryset = queryset.filter(event__end_datetime__lt=now)
        
        return queryset.select_related('event__category').order_by('-registered_at')

class UserEventWishlistView(generics.ListAPIView):
    """List user's event wishlist"""
    serializer_class = EventWishlistSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return EventWishlist.objects.filter(
            user=self.request.user,
            event__status='published'
        ).select_related('event__category').order_by('-created_at')

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def submit_event_feedback(request, event_slug):
    """Submit feedback for an attended event"""
    try:
        event = Event.objects.get(slug=event_slug, status='published')
        registration = EventRegistration.objects.get(user=request.user, event=event)
    except Event.DoesNotExist:
        return Response({'error': 'Event not found'}, status=status.HTTP_404_NOT_FOUND)
    except EventRegistration.DoesNotExist:
        return Response({'error': 'Registration not found'}, status=status.HTTP_404_NOT_FOUND)
    
    # Check if user attended the event
    if registration.status not in ['attended'] and not registration.checked_in_at:
        return Response({'error': 'Can only provide feedback for attended events'}, status=status.HTTP_400_BAD_REQUEST)
    
    serializer = EventFeedbackSerializer(registration, data=request.data, partial=True)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)
    
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET'])
@permission_classes([permissions.AllowAny])
def event_calendar_data(request):
    """Get events formatted for calendar display"""
    start_date = request.query_params.get('start')
    end_date = request.query_params.get('end')
    
    queryset = Event.objects.filter(status='published')
    
    if start_date:
        try:
            start_dt = timezone.datetime.fromisoformat(start_date.replace('Z', '+00:00'))
            queryset = queryset.filter(start_datetime__gte=start_dt)
        except ValueError:
            pass
    
    if end_date:
        try:
            end_dt = timezone.datetime.fromisoformat(end_date.replace('Z', '+00:00'))
            queryset = queryset.filter(start_datetime__lte=end_dt)
        except ValueError:
            pass
    
    events = []
    for event in queryset.select_related('category'):
        events.append({
            'id': event.id,
            'title': event.title,
            'start': event.start_datetime.isoformat(),
            'end': event.end_datetime.isoformat(),
            'allDay': event.all_day,
            'url': f'/events/{event.slug}',
            'backgroundColor': f'#{event.category.color}' if event.category.color else '#3b82f6',
            'borderColor': f'#{event.category.color}' if event.category.color else '#3b82f6',
            'textColor': '#ffffff',
            'extendedProps': {
                'slug': event.slug,
                'description': event.description,
                'event_type': event.event_type,
                'category': event.category.name,
                'is_virtual': event.is_virtual,
                'location': event.location_name or ('Virtual' if event.is_virtual else 'TBA'),
                'organizer': event.organizer_name,
                'registration_required': event.registration_required,
                'is_free': event.is_free,
                'can_register': event.can_register,
                'spots_remaining': event.spots_remaining
            }
        })
    
    return Response(events)