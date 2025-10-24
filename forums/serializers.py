from rest_framework import serializers
from .models import ForumCategory, ForumPost, PostLike, ForumFollow, PostReport
from authentication.serializers import UserSerializer


class ForumCategorySerializer(serializers.ModelSerializer):
    post_count = serializers.SerializerMethodField()
    
    class Meta:
        model = ForumCategory
        fields = ['id', 'name', 'description', 'color', 'icon', 'is_active', 'post_count', 'created_at']
        read_only_fields = ['id', 'created_at', 'post_count']
    
    def get_post_count(self, obj):
        return obj.posts.filter(is_approved=True).count()


class ForumPostSerializer(serializers.ModelSerializer):
    author = UserSerializer(read_only=True)
    category = ForumCategorySerializer(read_only=True)
    category_id = serializers.UUIDField(write_only=True)
    like_count = serializers.SerializerMethodField()
    is_liked = serializers.SerializerMethodField()
    reply_count = serializers.SerializerMethodField()
    
    class Meta:
        model = ForumPost
        fields = [
            'id', 'title', 'content', 'author', 'category', 'category_id',
            'parent_post', 'is_anonymous', 'is_pinned', 'is_locked', 'is_approved',
            'like_count', 'is_liked', 'reply_count', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'author', 'created_at', 'updated_at', 'like_count', 'is_liked', 'reply_count']
    
    def get_like_count(self, obj):
        return obj.likes.count()
    
    def get_is_liked(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return obj.likes.filter(user=request.user).exists()
        return False
    
    def get_reply_count(self, obj):
        return obj.replies.filter(is_approved=True).count()


class PostLikeSerializer(serializers.ModelSerializer):
    class Meta:
        model = PostLike
        fields = ['id', 'post', 'user', 'created_at']
        read_only_fields = ['id', 'user', 'created_at']


class ForumFollowSerializer(serializers.ModelSerializer):
    category = ForumCategorySerializer(read_only=True)
    
    class Meta:
        model = ForumFollow
        fields = ['id', 'category', 'user', 'created_at']
        read_only_fields = ['id', 'user', 'created_at']


class PostReportSerializer(serializers.ModelSerializer):
    post = ForumPostSerializer(read_only=True)
    reporter = UserSerializer(read_only=True)
    
    class Meta:
        model = PostReport
        fields = ['id', 'post', 'reporter', 'reason', 'description', 'status', 'created_at', 'resolved_at']
        read_only_fields = ['id', 'reporter', 'created_at', 'resolved_at']