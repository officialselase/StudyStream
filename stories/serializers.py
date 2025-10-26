from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import Story, StoryLike, StoryComment, StoryView

User = get_user_model()


class StoryAuthorSerializer(serializers.ModelSerializer):
    """Serializer for story author information"""
    class Meta:
        model = User
        fields = ['id', 'username', 'display_name']


class StorySerializer(serializers.ModelSerializer):
    """Serializer for Story model"""
    author = StoryAuthorSerializer(read_only=True)
    author_name = serializers.CharField(max_length=100)
    is_liked = serializers.SerializerMethodField()
    can_edit = serializers.SerializerMethodField()
    content_preview = serializers.SerializerMethodField()
    
    class Meta:
        model = Story
        fields = [
            'id', 'title', 'content', 'story_type', 'cancer_type', 
            'diagnosis_year', 'location', 'author', 'author_name', 
            'is_anonymous', 'status', 'is_featured', 'excerpt', 'tags',
            'views_count', 'likes_count', 'shares_count', 'created_at', 
            'updated_at', 'published_at', 'is_liked', 'can_edit', 
            'content_preview', 'content_warnings'
        ]
        read_only_fields = [
            'id', 'author', 'views_count', 'likes_count', 'shares_count',
            'created_at', 'updated_at', 'published_at', 'is_liked', 'can_edit'
        ]
    
    def get_is_liked(self, obj):
        """Check if current user has liked this story"""
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return StoryLike.objects.filter(user=request.user, story=obj).exists()
        return False
    
    def get_can_edit(self, obj):
        """Check if current user can edit this story"""
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return obj.author == request.user or request.user.is_staff
        return False
    
    def get_content_preview(self, obj):
        """Get content preview for list views"""
        content = obj.get_content()
        if len(content) > 300:
            return content[:300] + "..."
        return content
    
    def validate_tags(self, value):
        """Validate tags"""
        if len(value) > 10:
            raise serializers.ValidationError("Maximum 10 tags allowed")
        for tag in value:
            if len(tag) > 50:
                raise serializers.ValidationError("Tag length cannot exceed 50 characters")
        return value
    
    def create(self, validated_data):
        """Create a new story"""
        validated_data['author'] = self.context['request'].user
        return super().create(validated_data)


class StoryListSerializer(serializers.ModelSerializer):
    """Simplified serializer for story lists"""
    author = StoryAuthorSerializer(read_only=True)
    content_preview = serializers.SerializerMethodField()
    
    class Meta:
        model = Story
        fields = [
            'id', 'title', 'story_type', 'cancer_type', 'author', 
            'author_name', 'is_anonymous', 'is_featured', 'excerpt',
            'views_count', 'likes_count', 'created_at', 'published_at',
            'content_preview', 'tags'
        ]
    
    def get_content_preview(self, obj):
        """Get content preview"""
        if obj.excerpt:
            return obj.excerpt
        content = obj.get_content()
        if len(content) > 200:
            return content[:200] + "..."
        return content


class CreateStorySerializer(serializers.ModelSerializer):
    """Serializer for creating stories"""
    class Meta:
        model = Story
        fields = [
            'title', 'content', 'story_type', 'cancer_type', 
            'diagnosis_year', 'location', 'author_name', 'is_anonymous',
            'excerpt', 'tags', 'content_warnings'
        ]
    
    def validate_title(self, value):
        """Validate title"""
        if len(value.strip()) < 5:
            raise serializers.ValidationError("Title must be at least 5 characters long")
        return value.strip()
    
    def validate_content(self, value):
        """Validate content"""
        if len(value.strip()) < 50:
            raise serializers.ValidationError("Story content must be at least 50 characters long")
        return value.strip()
    
    def create(self, validated_data):
        """Create story with author"""
        validated_data['author'] = self.context['request'].user
        validated_data['status'] = 'submitted'  # Stories need review
        return super().create(validated_data)


class StoryCommentSerializer(serializers.ModelSerializer):
    """Serializer for story comments"""
    author = StoryAuthorSerializer(read_only=True)
    
    class Meta:
        model = StoryComment
        fields = [
            'id', 'content', 'author', 'is_anonymous', 
            'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'author', 'created_at', 'updated_at']
    
    def create(self, validated_data):
        """Create comment with author"""
        validated_data['author'] = self.context['request'].user
        return super().create(validated_data)


class StoryLikeSerializer(serializers.ModelSerializer):
    """Serializer for story likes"""
    class Meta:
        model = StoryLike
        fields = ['id', 'created_at']
        read_only_fields = ['id', 'created_at']