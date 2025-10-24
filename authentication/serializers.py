from rest_framework import serializers
from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password

User = get_user_model()

class UserSerializer(serializers.ModelSerializer):
    """
    User serializer for API responses
    Maintains compatibility with existing frontend
    """
    displayName = serializers.SerializerMethodField()
    uid = serializers.SerializerMethodField()
    isAnonymous = serializers.SerializerMethodField()
    
    class Meta:
        model = User
        fields = [
            'id', 'uid', 'email', 'username', 'displayName', 
            'isAnonymous', 'profile_visibility', 'mfa_enabled',
            'created_at', 'last_login'
        ]
        read_only_fields = ['id', 'created_at', 'last_login']
    
    def get_displayName(self, obj):
        """Get display name (decrypted if necessary)"""
        return obj.get_decrypted_display_name()
    
    def get_uid(self, obj):
        """Return ID as uid for frontend compatibility"""
        return str(obj.id)
    
    def get_isAnonymous(self, obj):
        """Return anonymous status for frontend compatibility"""
        return obj.is_anonymous_user


class UserRegistrationSerializer(serializers.ModelSerializer):
    """
    User registration serializer with validation
    """
    password = serializers.CharField(write_only=True, validators=[validate_password])
    password_confirm = serializers.CharField(write_only=True)
    
    class Meta:
        model = User
        fields = [
            'email', 'username', 'display_name', 'password', 
            'password_confirm', 'profile_visibility'
        ]
    
    def validate(self, attrs):
        """Validate password confirmation"""
        if attrs['password'] != attrs['password_confirm']:
            raise serializers.ValidationError("Passwords don't match")
        return attrs
    
    def validate_email(self, value):
        """Validate email uniqueness"""
        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError("Email already registered")
        return value
    
    def validate_username(self, value):
        """Validate username uniqueness"""
        if User.objects.filter(username=value).exists():
            raise serializers.ValidationError("Username already taken")
        return value
    
    def create(self, validated_data):
        """Create user with encrypted sensitive data"""
        validated_data.pop('password_confirm')
        password = validated_data.pop('password')
        
        user = User.objects.create_user(
            password=password,
            **validated_data
        )
        
        return user


class UserProfileSerializer(serializers.ModelSerializer):
    """
    User profile serializer for profile updates
    """
    displayName = serializers.CharField(source='display_name', required=False)
    
    class Meta:
        model = User
        fields = [
            'display_name', 'displayName', 'profile_visibility',
            'first_name', 'last_name'
        ]
    
    def update(self, instance, validated_data):
        """Update user profile with encryption"""
        # Handle display_name encryption
        if 'display_name' in validated_data:
            instance.display_name = validated_data['display_name']
            instance.encrypted_display_name = ''  # Will be re-encrypted on save
        
        return super().update(instance, validated_data)