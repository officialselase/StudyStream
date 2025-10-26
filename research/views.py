from rest_framework import generics, status, filters
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend
from django.db.models import Q
from .models import ResearchStudy, ResearchParticipant, ResearchInterest
from .serializers import (
    ResearchStudySerializer, ResearchStudyListSerializer,
    ResearchParticipantSerializer, ResearchInterestSerializer
)


class ResearchStudyListView(generics.ListAPIView):
    """List all active research studies"""
    
    queryset = ResearchStudy.objects.filter(status__in=['recruiting', 'active'])
    serializer_class = ResearchStudyListSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['study_type', 'status']
    search_fields = ['title', 'description', 'cancer_types', 'location']
    ordering_fields = ['created_at', 'title']
    ordering = ['-created_at']


class ResearchStudyDetailView(generics.RetrieveAPIView):
    """Get detailed information about a specific research study"""
    
    queryset = ResearchStudy.objects.all()
    serializer_class = ResearchStudySerializer


class ResearchParticipantCreateView(generics.CreateAPIView):
    """Apply to participate in a research study"""
    
    queryset = ResearchParticipant.objects.all()
    serializer_class = ResearchParticipantSerializer
    
    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        # Check for duplicate applications
        study_id = serializer.validated_data['study'].id
        email = serializer.validated_data['email']
        
        existing_application = ResearchParticipant.objects.filter(
            study_id=study_id,
            email=email
        ).first()
        
        if existing_application:
            return Response(
                {
                    'error': 'You have already applied for this study.',
                    'existing_application_id': existing_application.id,
                    'status': existing_application.status
                },
                status=status.HTTP_400_BAD_REQUEST
            )
        
        self.perform_create(serializer)
        headers = self.get_success_headers(serializer.data)
        
        return Response(
            {
                'message': 'Your application has been submitted successfully. The research team will contact you if you are eligible.',
                'application': serializer.data
            },
            status=status.HTTP_201_CREATED,
            headers=headers
        )


class ResearchInterestCreateView(generics.CreateAPIView):
    """Register general interest in research participation"""
    
    queryset = ResearchInterest.objects.all()
    serializer_class = ResearchInterestSerializer
    
    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        # Check for existing registration
        email = serializer.validated_data['email']
        existing_interest = ResearchInterest.objects.filter(email=email).first()
        
        if existing_interest:
            # Update existing registration
            for attr, value in serializer.validated_data.items():
                setattr(existing_interest, attr, value)
            existing_interest.save()
            
            return Response(
                {
                    'message': 'Your research interest profile has been updated.',
                    'profile': ResearchInterestSerializer(existing_interest).data
                },
                status=status.HTTP_200_OK
            )
        
        self.perform_create(serializer)
        headers = self.get_success_headers(serializer.data)
        
        return Response(
            {
                'message': 'Thank you for your interest in research participation. We will notify you about relevant studies.',
                'profile': serializer.data
            },
            status=status.HTTP_201_CREATED,
            headers=headers
        )


@api_view(['GET'])
def research_statistics(request):
    """Get research participation statistics"""
    
    total_studies = ResearchStudy.objects.count()
    active_studies = ResearchStudy.objects.filter(status__in=['recruiting', 'active']).count()
    total_participants = ResearchParticipant.objects.count()
    enrolled_participants = ResearchParticipant.objects.filter(status='enrolled').count()
    research_interests = ResearchInterest.objects.count()
    
    # Study types breakdown
    study_types = {}
    for study_type, label in ResearchStudy.STUDY_TYPE_CHOICES:
        count = ResearchStudy.objects.filter(
            study_type=study_type,
            status__in=['recruiting', 'active']
        ).count()
        if count > 0:
            study_types[study_type] = {
                'label': label,
                'count': count
            }
    
    # Cancer types being studied
    cancer_types = set()
    for study in ResearchStudy.objects.filter(status__in=['recruiting', 'active']):
        if study.cancer_types:
            types = [ct.strip() for ct in study.cancer_types.split(',')]
            cancer_types.update(types)
    
    return Response({
        'total_studies': total_studies,
        'active_studies': active_studies,
        'total_participants': total_participants,
        'enrolled_participants': enrolled_participants,
        'research_interests': research_interests,
        'study_types': study_types,
        'cancer_types_studied': sorted(list(cancer_types))
    })


@api_view(['GET'])
def research_opportunities_by_cancer_type(request):
    """Get research opportunities filtered by cancer type"""
    
    cancer_type = request.GET.get('cancer_type', '').strip()
    
    if not cancer_type:
        return Response(
            {'error': 'cancer_type parameter is required'},
            status=status.HTTP_400_BAD_REQUEST
        )
    
    studies = ResearchStudy.objects.filter(
        status__in=['recruiting', 'active'],
        cancer_types__icontains=cancer_type
    )
    
    serializer = ResearchStudyListSerializer(studies, many=True)
    
    return Response({
        'cancer_type': cancer_type,
        'studies': serializer.data,
        'count': len(serializer.data)
    })


class ResearchParticipantListView(generics.ListAPIView):
    """List research participants (for admin use)"""
    
    queryset = ResearchParticipant.objects.all()
    serializer_class = ResearchParticipantSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['study', 'status', 'cancer_status']
    search_fields = ['name', 'email', 'cancer_type']
    ordering_fields = ['created_at', 'name']
    ordering = ['-created_at']


class ResearchInterestListView(generics.ListAPIView):
    """List research interests (for admin use)"""
    
    queryset = ResearchInterest.objects.all()
    serializer_class = ResearchInterestSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['cancer_experience', 'willing_to_travel']
    search_fields = ['name', 'email', 'location']
    ordering_fields = ['created_at', 'name']
    ordering = ['-created_at']