from rest_framework import serializers
from .models import Specialty, Region, HealthcareProvider, ProviderRating, ProviderAvailability

class SpecialtySerializer(serializers.ModelSerializer):
    class Meta:
        model = Specialty
        fields = ['id', 'name', 'description']

class RegionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Region
        fields = ['id', 'name']

class ProviderAvailabilitySerializer(serializers.ModelSerializer):
    class Meta:
        model = ProviderAvailability
        fields = ['day_of_week', 'start_time', 'end_time']

class ProviderRatingSerializer(serializers.ModelSerializer):
    user_name = serializers.SerializerMethodField()
    
    class Meta:
        model = ProviderRating
        fields = ['id', 'rating', 'review', 'user_name', 'is_anonymous', 'created_at']
    
    def get_user_name(self, obj):
        if obj.is_anonymous:
            return "Anonymous"
        return obj.user.username if obj.user else "Unknown"

class HealthcareProviderListSerializer(serializers.ModelSerializer):
    """Serializer for provider list view with essential information"""
    specialties = SpecialtySerializer(many=True, read_only=True)
    region = RegionSerializer(read_only=True)
    average_rating = serializers.SerializerMethodField()
    total_ratings = serializers.SerializerMethodField()
    
    class Meta:
        model = HealthcareProvider
        fields = [
            'id', 'full_name', 'provider_type', 'hospital_name', 
            'city', 'region', 'specialties', 'phone', 'email',
            'accepts_new_patients', 'languages_spoken', 'years_experience',
            'average_rating', 'total_ratings', 'is_verified'
        ]
    
    def get_average_rating(self, obj):
        ratings = obj.ratings.filter(is_approved=True)
        if ratings.exists():
            return round(sum(r.rating for r in ratings) / len(ratings), 1)
        return None
    
    def get_total_ratings(self, obj):
        return obj.ratings.filter(is_approved=True).count()

class HealthcareProviderDetailSerializer(serializers.ModelSerializer):
    """Serializer for provider detail view with complete information"""
    specialties = SpecialtySerializer(many=True, read_only=True)
    region = RegionSerializer(read_only=True)
    availability = ProviderAvailabilitySerializer(many=True, read_only=True)
    ratings = ProviderRatingSerializer(many=True, read_only=True)
    average_rating = serializers.SerializerMethodField()
    total_ratings = serializers.SerializerMethodField()
    
    class Meta:
        model = HealthcareProvider
        fields = [
            'id', 'title', 'first_name', 'last_name', 'full_name',
            'provider_type', 'specialties', 'phone', 'email', 'website',
            'hospital_name', 'address', 'city', 'region',
            'years_experience', 'education', 'certifications',
            'services_offered', 'languages_spoken',
            'accepts_new_patients', 'accepts_insurance', 'insurance_accepted',
            'consultation_fee_range', 'is_verified', 'verification_date',
            'availability', 'ratings', 'average_rating', 'total_ratings'
        ]
    
    def get_average_rating(self, obj):
        approved_ratings = obj.ratings.filter(is_approved=True)
        if approved_ratings.exists():
            return round(sum(r.rating for r in approved_ratings) / len(approved_ratings), 1)
        return None
    
    def get_total_ratings(self, obj):
        return obj.ratings.filter(is_approved=True).count()

class CreateProviderRatingSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProviderRating
        fields = ['provider', 'rating', 'review', 'is_anonymous']
    
    def create(self, validated_data):
        validated_data['user'] = self.context['request'].user
        return super().create(validated_data)
    
    def validate(self, data):
        user = self.context['request'].user
        provider = data['provider']
        
        # Check if user already rated this provider
        if ProviderRating.objects.filter(user=user, provider=provider).exists():
            raise serializers.ValidationError("You have already rated this provider.")
        
        return data