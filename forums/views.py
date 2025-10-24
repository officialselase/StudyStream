from rest_framework import viewsets, status, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.pagination import PageNumberPagination
from django.db.models import Q, Count
from django.shortcuts import get_object_or_404
from .models import ForumCategory, ForumPost, PostLike, ForumFollow, PostReport
from .serializers import (
    ForumCategorySerializer, ForumPostSerializer, PostLikeSerializer,
    ForumFollowSerializer, PostReportSerializer
)


class StandardResultsSetPagination(PageNumberPagination):
    page_size = 20
    page_size_query_param = 'page_size'
    max_page_size = 100


class ForumCategoryViewSet(viewsets.ModelViewSet):
    queryset = ForumCategory.objects.filter(is_active=True).order_by('name')
    serializer_class = ForumCategorySerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    
    @action(detail=True, methods=['get'])
    def posts(self, request, pk=None):
        """Get posts for a specific category"""
        category = self.get_object()
        posts = ForumPost.objects.filter(
            category=category,
            is_approved=True,
            parent_post__isnull=True  # Only top-level posts
        ).select_related('author', 'category').order_by('-is_pinned', '-created_at')
        
        paginator = StandardResultsSetPagination()
        page = paginator.paginate_queryset(posts, request)
        serializer = ForumPostSerializer(page, many=True, context={'request': request})
        return paginator.get_paginated_response(serializer.data)
    
    @action(detail=True, methods=['post'])
    def follow(self, request, pk=None):
        """Follow/unfollow a category"""
        if not request.user.is_authenticated:
            return Response({'error': 'Authentication required'}, status=status.HTTP_401_UNAUTHORIZED)
        
        category = self.get_object()
        follow, created = ForumFollow.objects.get_or_create(
            user=request.user,
            category=category
        )
        
        if not created:
            follow.delete()
            return Response({'following': False})
        
        return Response({'following': True})


class ForumPostViewSet(viewsets.ModelViewSet):
    serializer_class = ForumPostSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    pagination_class = StandardResultsSetPagination
    
    def get_queryset(self):
        queryset = ForumPost.objects.filter(is_approved=True).select_related('author', 'category')
        
        # Filter by category
        category_id = self.request.query_params.get('category')
        if category_id:
            queryset = queryset.filter(category_id=category_id)
        
        # Filter by parent post (replies)
        parent_id = self.request.query_params.get('parent')
        if parent_id:
            queryset = queryset.filter(parent_post_id=parent_id)
        else:
            queryset = queryset.filter(parent_post__isnull=True)
        
        # Search functionality
        search = self.request.query_params.get('search')
        if search:
            queryset = queryset.filter(
                Q(title__icontains=search) | Q(content__icontains=search)
            )
        
        return queryset.order_by('-is_pinned', '-created_at')
    
    def perform_create(self, serializer):
        serializer.save(author=self.request.user)
    
    def perform_update(self, serializer):
        # Only allow author or admin to update
        post = self.get_object()
        if post.author != self.request.user and not self.request.user.is_staff:
            return Response({'error': 'Permission denied'}, status=status.HTTP_403_FORBIDDEN)
        serializer.save()
    
    @action(detail=True, methods=['post'])
    def like(self, request, pk=None):
        """Like/unlike a post"""
        if not request.user.is_authenticated:
            return Response({'error': 'Authentication required'}, status=status.HTTP_401_UNAUTHORIZED)
        
        post = self.get_object()
        like, created = PostLike.objects.get_or_create(
            user=request.user,
            post=post
        )
        
        if not created:
            like.delete()
            return Response({'liked': False, 'like_count': post.likes.count()})
        
        return Response({'liked': True, 'like_count': post.likes.count()})
    
    @action(detail=True, methods=['get'])
    def replies(self, request, pk=None):
        """Get replies for a post"""
        post = self.get_object()
        replies = ForumPost.objects.filter(
            parent_post=post,
            is_approved=True
        ).select_related('author', 'category').order_by('created_at')
        
        paginator = StandardResultsSetPagination()
        page = paginator.paginate_queryset(replies, request)
        serializer = ForumPostSerializer(page, many=True, context={'request': request})
        return paginator.get_paginated_response(serializer.data)
    
    @action(detail=True, methods=['post'])
    def report(self, request, pk=None):
        """Report a post"""
        if not request.user.is_authenticated:
            return Response({'error': 'Authentication required'}, status=status.HTTP_401_UNAUTHORIZED)
        
        post = self.get_object()
        serializer = PostReportSerializer(data=request.data)
        
        if serializer.is_valid():
            serializer.save(post=post, reporter=request.user)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class PostReportViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = PostReport.objects.all().select_related('post', 'reporter')
    serializer_class = PostReportSerializer
    permission_classes = [permissions.IsAdminUser]
    
    @action(detail=True, methods=['post'])
    def resolve(self, request, pk=None):
        """Resolve a report"""
        report = self.get_object()
        report.status = 'resolved'
        report.save()
        
        serializer = self.get_serializer(report)
        return Response(serializer.data)