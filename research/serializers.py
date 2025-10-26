from rest_framework import serializers
from .models import ResearchStudy, ResearchParticipant, ResearchInterest


class ResearchStudySerializer(serializers.ModelSerializer):
    """Serializer for research studies"""
    
    participant_count = serializers.SerializerMethodField()
    
    class Meta:
        model = ResearchStudy
        fields = [
            'id', 'title', 'description', 'detailed_description', 'study_type', 'status',
            'min_age', 'max_age', 'cancer_types', 'eligibility_criteria', 'exclusion_criteria',
            'duration', 'location', 'principal_investigator', 'institution',
            'contact_email', 'contact_phone', 'time_commitment', 'compensation',
            'benefits', 'risks', 'irb_approval', 'registration_number',
            'participant_count', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at', 'participant_count']
    
    def get_participant_count(self, obj):
        return obj.participants.filter(status__in=['enrolled', 'eligible', 'contacted']).count()


class ResearchParticipantSerializer(serializers.ModelSerializer):
    """Serializer for research participants"""
    
    study_title = serializers.CharField(source='study.title', read_only=True)
    
    class Meta:
        model = ResearchParticipant
        fields = [
            'id', 'study', 'study_title', 'name', 'email', 'phone', 'age', 'location',
            'cancer_status', 'cancer_type', 'diagnosis_date', 'current_treatment',
            'treatment_history', 'medical_conditions', 'medications', 'motivation',
            'availability', 'previous_research', 'consent_to_contact',
            'preferred_contact_method', 'status', 'created_at'
        ]
        read_only_fields = ['id', 'status', 'created_at', 'study_title']
    
    def validate_age(self, value):
        if value < 18 or value > 120:
            raise serializers.ValidationError("Age must be between 18 and 120.")
        return value
    
    def validate(self, data):
        # Check if participant meets study age requirements
        study = data.get('study')
        age = data.get('age')
        
        if study and age:
            if study.min_age and age < study.min_age:
                raise serializers.ValidationError(
                    f"You must be at least {study.min_age} years old to participate in this study."
                )
            if study.max_age and age > study.max_age:
                raise serializers.ValidationError(
                    f"This study is limited to participants under {study.max_age} years old."
                )
        
        return data


class ResearchInterestSerializer(serializers.ModelSerializer):
    """Serializer for research interest registration"""
    
    class Meta:
        model = ResearchInterest
        fields = [
            'id', 'name', 'email', 'phone', 'location', 'interest_areas',
            'cancer_types_of_interest', 'cancer_experience', 'research_experience',
            'willing_to_travel', 'max_travel_distance', 'preferred_study_types',
            'newsletter_subscription', 'contact_frequency', 'created_at'
        ]
        read_only_fields = ['id', 'created_at']
    
    def validate_interest_areas(self, value):
        if not value or len(value) == 0:
            raise serializers.ValidationError("Please select at least one area of interest.")
        
        valid_areas = [choice[0] for choice in ResearchInterest.INTEREST_AREAS]
        for area in value:
            if area not in valid_areas:
                raise serializers.ValidationError(f"'{area}' is not a valid interest area.")
        
        return value
    
    def validate_preferred_study_types(self, value):
        if value:
            valid_types = [choice[0] for choice in ResearchStudy.STUDY_TYPE_CHOICES]
            for study_type in value:
                if study_type not in valid_types:
                    raise serializers.ValidationError(f"'{study_type}' is not a valid study type.")
        
        return value


class ResearchStudyListSerializer(serializers.ModelSerializer):
    """Simplified serializer for study listings"""
    
    participant_count = serializers.SerializerMethodField()
    cancer_types_list = serializers.SerializerMethodField()
    
    class Meta:
        model = ResearchStudy
        fields = [
            'id', 'title', 'description', 'study_type', 'status', 'location',
            'duration', 'time_commitment', 'compensation', 'cancer_types_list',
            'participant_count', 'created_at'
        ]
    
    def get_participant_count(self, obj):
        return obj.participants.filter(status__in=['enrolled', 'eligible', 'contacted']).count()
    
    def get_cancer_types_list(self, obj):
        if obj.cancer_types:
            return [ct.strip() for ct in obj.cancer_types.split(',')]
        return []