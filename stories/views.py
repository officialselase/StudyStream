from rest_framework import viewsets, status, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.pagination import PageNumberPagination
from django.db.models import Q, Count
from django.shortcuts import get_object_or_404
from django.utils import timezone
from .models import Story, StoryLike, StoryComment, StoryView
from .serializers import (
    StorySerializer, StoryListSerializer, CreateStorySerializer,
    StoryCommentSerializer, StoryLikeSerializer
)


class StandardResultsSetPagination(PageNumberPagination):
    page_size = 12
    page_size_query_param = 'page_size'
    max_page_size = 50


class StoryViewSet(viewsets.ModelViewSet):
    """ViewSet for managing stories"""
    pagination_class = StandardResultsSetPagination
    
    def get_serializer_class(self):
        if self.action == 'list':
            return StoryListSerializer
        elif self.action == 'create':
            return CreateStorySerializer
        return StorySerializer
    
    def get_permissions(self):
        """Set permissions based on action"""
        if self.action in ['create', 'update', 'partial_update', 'destroy']:
            permission_classes = [permissions.IsAuthenticated]
        else:
            permission_classes = [permissions.AllowAny]
        return [permission() for permission in permission_classes]
    
    def get_queryset(self):
        """Get stories based on user permissions and filters"""
        user = self.request.user
        
        # Base queryset - published stories for anonymous users
        if not user.is_authenticated:
            queryset = Story.objects.filter(status='published')
        else:
            # Authenticated users can see their own stories + published stories
            queryset = Story.objects.filter(
                Q(status='published') | Q(author=user)
            )
        
        # Apply filters
        story_type = self.request.query_params.get('type')
        if story_type:
            queryset = queryset.filter(story_type=story_type)
        
        cancer_type = self.request.query_params.get('cancer_type')
        if cancer_type:
            queryset = queryset.filter(cancer_type__icontains=cancer_type)
        
        location = self.request.query_params.get('location')
        if location:
            queryset = queryset.filter(location__icontains=location)
        
        # Search functionality
        search = self.request.query_params.get('search')
        if search:
            queryset = queryset.filter(
                Q(title__icontains=search) | 
                Q(content__icontains=search) |
                Q(excerpt__icontains=search) |
                Q(tags__contains=[search])
            )
        
        # Featured stories
        featured = self.request.query_params.get('featured')
        if featured == 'true':
            queryset = queryset.filter(
                is_featured=True
            ).filter(
                Q(featured_until__isnull=True) | Q(featured_until__gt=timezone.now())
            )
        
        return queryset.select_related('author').order_by('-is_featured', '-published_at', '-created_at')
    
    def retrieve(self, request, *args, **kwargs):
        """Retrieve a single story and track view"""
        story = self.get_object()
        
        # Check if user can view this story
        if not story.can_be_viewed_by(request.user):
            return Response(
                {'error': 'Story not found or not accessible'}, 
                status=status.HTTP_404_NOT_FOUND
            )
        
        # Track view (avoid duplicate views from same user/IP)
        self.track_view(story, request)
        
        serializer = self.get_serializer(story)
        return Response(serializer.data)
    
    def track_view(self, story, request):
        """Track story view"""
        ip_address = self.get_client_ip(request)
        user_agent = request.META.get('HTTP_USER_AGENT', '')
        
        # Check if view already exists (prevent spam)
        existing_view = StoryView.objects.filter(
            story=story,
            ip_address=ip_address,
            created_at__gte=timezone.now() - timezone.timedelta(hours=1)
        )
        
        if request.user.is_authenticated:
            existing_view = existing_view.filter(user=request.user)
        
        if not existing_view.exists():
            StoryView.objects.create(
                story=story,
                user=request.user if request.user.is_authenticated else None,
                ip_address=ip_address,
                user_agent=user_agent
            )
            # Update view count
            story.views_count = story.story_views.count()
            story.save(update_fields=['views_count'])
    
    def get_client_ip(self, request):
        """Get client IP address"""
        x_forwarded_for = request.META.get('HTTP_X_FORWARDED_FOR')
        if x_forwarded_for:
            ip = x_forwarded_for.split(',')[0]
        else:
            ip = request.META.get('REMOTE_ADDR')
        return ip
    
    def perform_update(self, serializer):
        """Update story with permission check"""
        story = self.get_object()
        if story.author != self.request.user and not self.request.user.is_staff:
            return Response(
                {'error': 'Permission denied'}, 
                status=status.HTTP_403_FORBIDDEN
            )
        
        # Reset status to submitted if content changed
        if 'content' in serializer.validated_data or 'title' in serializer.validated_data:
            serializer.validated_data['status'] = 'submitted'
        
        serializer.save()
    
    def perform_destroy(self, instance):
        """Delete story with permission check"""
        if instance.author != self.request.user and not self.request.user.is_staff:
            return Response(
                {'error': 'Permission denied'}, 
                status=status.HTTP_403_FORBIDDEN
            )
        instance.delete()
    
    @action(detail=True, methods=['post'])
    def like(self, request, pk=None):
        """Like/unlike a story"""
        if not request.user.is_authenticated:
            return Response(
                {'error': 'Authentication required'}, 
                status=status.HTTP_401_UNAUTHORIZED
            )
        
        story = self.get_object()
        like, created = StoryLike.objects.get_or_create(
            user=request.user,
            story=story
        )
        
        if not created:
            like.delete()
            liked = False
        else:
            liked = True
        
        # Update like count
        story.likes_count = story.likes.count()
        story.save(update_fields=['likes_count'])
        
        return Response({
            'liked': liked, 
            'like_count': story.likes_count
        })
    
    @action(detail=True, methods=['get', 'post'])
    def comments(self, request, pk=None):
        """Get or create comments for a story"""
        story = self.get_object()
        
        if request.method == 'GET':
            comments = story.comments.filter(is_approved=True).select_related('author')
            paginator = StandardResultsSetPagination()
            page = paginator.paginate_queryset(comments, request)
            serializer = StoryCommentSerializer(page, many=True, context={'request': request})
            return paginator.get_paginated_response(serializer.data)
        
        elif request.method == 'POST':
            if not request.user.is_authenticated:
                return Response(
                    {'error': 'Authentication required'}, 
                    status=status.HTTP_401_UNAUTHORIZED
                )
            
            serializer = StoryCommentSerializer(data=request.data, context={'request': request})
            if serializer.is_valid():
                serializer.save(story=story)
                return Response(serializer.data, status=status.HTTP_201_CREATED)
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    @action(detail=False, methods=['get'])
    def featured(self, request):
        """Get featured stories"""
        featured_stories = self.get_queryset().filter(
            is_featured=True
        ).filter(
            Q(featured_until__isnull=True) | Q(featured_until__gt=timezone.now())
        )[:6]  # Limit to 6 featured stories
        
        serializer = StoryListSerializer(featured_stories, many=True, context={'request': request})
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'])
    def recent(self, request):
        """Get recent stories"""
        recent_stories = self.get_queryset()[:8]  # Limit to 8 recent stories
        serializer = StoryListSerializer(recent_stories, many=True, context={'request': request})
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'])
    def my_stories(self, request):
        """Get current user's stories"""
        if not request.user.is_authenticated:
            return Response(
                {'error': 'Authentication required'}, 
                status=status.HTTP_401_UNAUTHORIZED
            )
        
        user_stories = Story.objects.filter(author=request.user).order_by('-created_at')
        paginator = StandardResultsSetPagination()
        page = paginator.paginate_queryset(user_stories, request)
        serializer = StorySerializer(page, many=True, context={'request': request})
        return paginator.get_paginated_response(serializer.data)
    
    @action(detail=False, methods=['get'])
    def stats(self, request):
        """Get story statistics"""
        stats = {
            'total_stories': Story.objects.filter(status='published').count(),
            'story_types': Story.objects.filter(status='published').values('story_type').annotate(
                count=Count('id')
            ),
            'recent_count': Story.objects.filter(
                status='published',
                created_at__gte=timezone.now() - timezone.timedelta(days=30)
            ).count()
        }
        return Response(stats)