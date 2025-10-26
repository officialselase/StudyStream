from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import VolunteerOpportunity, VolunteerApplication, VolunteerProfile, VolunteerHours

User = get_user_model()

class VolunteerOpportunitySerializer(serializers.ModelSerializer):
    """Serializer for volunteer opportunities"""
    applications_count = serializers.SerializerMethodField()
    
    class Meta:
        model = VolunteerOpportunity
        fields = [
            'id', 'title', 'description', 'requirements', 'commitment_level',
            'location', 'training_provided', 'is_active', 'skills_needed',
            'category', 'created_at', 'updated_at', 'applications_count'
        ]
        read_only_fields = ['created_at', 'updated_at', 'applications_count']
    
    def get_applications_count(self, obj):
        return obj.applications.count()

class VolunteerApplicationSerializer(serializers.ModelSerializer):
    """Serializer for volunteer applications"""
    opportunity_title = serializers.CharField(source='opportunity.title', read_only=True)
    user_email = serializers.CharField(source='user.email', read_only=True)
    
    class Meta:
        model = VolunteerApplication
        fields = [
            'id', 'opportunity', 'opportunity_title', 'user_email',
            'full_name', 'email', 'phone', 'city', 'region', 'availability',
            'relevant_experience', 'experience_details', 'motivation', 'skills',
            'education_background', 'employment_status', 'languages_spoken',
            'emergency_contact_name', 'emergency_contact_phone', 'emergency_contact_relationship',
            'status', 'applied_at', 'reviewed_at', 'additional_comments',
            'background_check_completed', 'orientation_completed'
        ]
        read_only_fields = [
            'user', 'applied_at', 'reviewed_at', 'status', 'background_check_completed',
            'orientation_completed', 'opportunity_title', 'user_email'
        ]
    
    def create(self, validated_data):
        # Set the user from the request context
        validated_data['user'] = self.context['request'].user
        return super().create(validated_data)

class VolunteerApplicationUpdateSerializer(serializers.ModelSerializer):
    """Serializer for updating volunteer application status (admin only)"""
    
    class Meta:
        model = VolunteerApplication
        fields = ['status', 'additional_comments', 'background_check_completed', 'orientation_completed']

class VolunteerProfileSerializer(serializers.ModelSerializer):
    """Serializer for volunteer profiles"""
    user_name = serializers.CharField(source='user.get_full_name', read_only=True)
    user_email = serializers.CharField(source='user.email', read_only=True)
    active_opportunities = serializers.SerializerMethodField()
    
    class Meta:
        model = VolunteerProfile
        fields = [
            'id', 'volunteer_id', 'user_name', 'user_email', 'start_date',
            'status', 'total_hours', 'training_completed', 'certifications',
            'performance_rating', 'recognition_awards', 'preferred_communication',
            'active_opportunities', 'created_at', 'updated_at'
        ]
        read_only_fields = ['volunteer_id', 'user_name', 'user_email', 'created_at', 'updated_at']
    
    def get_active_opportunities(self, obj):
        active_assignments = obj.volunteerassignment_set.filter(is_active=True)
        return [
            {
                'id': assignment.opportunity.id,
                'title': assignment.opportunity.title,
                'hours_logged': assignment.hours_logged
            }
            for assignment in active_assignments
        ]

class VolunteerHoursSerializer(serializers.ModelSerializer):
    """Serializer for volunteer hours logging"""
    volunteer_name = serializers.CharField(source='volunteer.user.get_full_name', read_only=True)
    opportunity_title = serializers.CharField(source='opportunity.title', read_only=True)
    verified_by_name = serializers.CharField(source='verified_by.get_full_name', read_only=True)
    
    class Meta:
        model = VolunteerHours
        fields = [
            'id', 'volunteer', 'volunteer_name', 'opportunity', 'opportunity_title',
            'date', 'hours', 'description', 'verified_by', 'verified_by_name',
            'verified_at', 'created_at'
        ]
        read_only_fields = ['volunteer_name', 'opportunity_title', 'verified_by_name', 'created_at']

class VolunteerStatsSerializer(serializers.Serializer):
    """Serializer for volunteer statistics"""
    total_volunteers = serializers.IntegerField()
    active_volunteers = serializers.IntegerField()
    total_hours = serializers.DecimalField(max_digits=10, decimal_places=2)
    total_opportunities = serializers.IntegerField()
    pending_applications = serializers.IntegerField()
    recent_applications = serializers.ListField()