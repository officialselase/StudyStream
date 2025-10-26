from rest_framework import generics, filters, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from django_filters.rest_framework import DjangoFilterBackend
from django.db.models import Q, Avg, Count
from .models import Specialty, Region, HealthcareProvider, ProviderRating
from .serializers import (
    SpecialtySerializer, RegionSerializer, 
    HealthcareProviderListSerializer, HealthcareProviderDetailSerializer,
    CreateProviderRatingSerializer
)

class SpecialtyListView(generics.ListAPIView):
    """List all active medical specialties"""
    queryset = Specialty.objects.filter(is_active=True)
    serializer_class = SpecialtySerializer
    permission_classes = [AllowAny]

class RegionListView(generics.ListAPIView):
    """List all active regions in Ghana"""
    queryset = Region.objects.filter(is_active=True)
    serializer_class = RegionSerializer
    permission_classes = [AllowAny]

class HealthcareProviderListView(generics.ListAPIView):
    """List healthcare providers with search and filtering"""
    serializer_class = HealthcareProviderListSerializer
    permission_classes = [AllowAny]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['provider_type', 'region', 'specialties', 'accepts_new_patients', 'is_verified']
    search_fields = ['first_name', 'last_name', 'hospital_name', 'city', 'services_offered']
    ordering_fields = ['last_name', 'years_experience', 'hospital_name']
    ordering = ['last_name', 'first_name']
    
    def get_queryset(self):
        queryset = HealthcareProvider.objects.filter(
            is_active=True
        ).select_related('region').prefetch_related('specialties', 'ratings')
        
        # Custom filtering
        provider_type = self.request.query_params.get('provider_type')
        region_id = self.request.query_params.get('region')
        specialty_id = self.request.query_params.get('specialty')
        accepts_new_patients = self.request.query_params.get('accepts_new_patients')
        min_rating = self.request.query_params.get('min_rating')
        
        if provider_type:
            queryset = queryset.filter(provider_type=provider_type)
        
        if region_id:
            queryset = queryset.filter(region_id=region_id)
        
        if specialty_id:
            queryset = queryset.filter(specialties__id=specialty_id)
        
        if accepts_new_patients == 'true':
            queryset = queryset.filter(accepts_new_patients=True)
        
        if min_rating:
            try:
                min_rating = float(min_rating)
                # Filter providers with average rating >= min_rating
                queryset = queryset.annotate(
                    avg_rating=Avg('ratings__rating', filter=Q(ratings__is_approved=True))
                ).filter(avg_rating__gte=min_rating)
            except ValueError:
                pass
        
        return queryset.distinct()

class HealthcareProviderDetailView(generics.RetrieveAPIView):
    """Get detailed information about a specific healthcare provider"""
    queryset = HealthcareProvider.objects.filter(is_active=True)
    serializer_class = HealthcareProviderDetailSerializer
    permission_classes = [AllowAny]
    
    def get_queryset(self):
        return super().get_queryset().select_related('region').prefetch_related(
            'specialties', 'availability', 'ratings__user'
        )

class CreateProviderRatingView(generics.CreateAPIView):
    """Create a rating/review for a healthcare provider"""
    serializer_class = CreateProviderRatingSerializer
    permission_classes = [IsAuthenticated]
    
    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

@api_view(['GET'])
@permission_classes([AllowAny])
def provider_search_suggestions(request):
    """Get search suggestions for provider search"""
    query = request.GET.get('q', '').strip()
    
    if len(query) < 2:
        return Response({'suggestions': []})
    
    # Get suggestions from provider names, hospital names, and cities
    providers = HealthcareProvider.objects.filter(
        Q(first_name__icontains=query) |
        Q(last_name__icontains=query) |
        Q(hospital_name__icontains=query) |
        Q(city__icontains=query),
        is_active=True
    ).values_list('first_name', 'last_name', 'hospital_name', 'city')[:10]
    
    suggestions = set()
    for first_name, last_name, hospital_name, city in providers:
        suggestions.add(f"Dr. {first_name} {last_name}")
        suggestions.add(hospital_name)
        suggestions.add(city)
    
    # Also add specialty suggestions
    specialties = Specialty.objects.filter(
        name__icontains=query,
        is_active=True
    ).values_list('name', flat=True)[:5]
    
    suggestions.update(specialties)
    
    return Response({
        'suggestions': sorted(list(suggestions))[:10]
    })

@api_view(['GET'])
@permission_classes([AllowAny])
def provider_statistics(request):
    """Get statistics about healthcare providers"""
    stats = {
        'total_providers': HealthcareProvider.objects.filter(is_active=True).count(),
        'verified_providers': HealthcareProvider.objects.filter(is_active=True, is_verified=True).count(),
        'accepting_new_patients': HealthcareProvider.objects.filter(
            is_active=True, accepts_new_patients=True
        ).count(),
        'providers_by_type': {},
        'providers_by_region': {},
    }
    
    # Providers by type
    provider_types = HealthcareProvider.objects.filter(is_active=True).values(
        'provider_type'
    ).annotate(count=Count('id')).order_by('-count')
    
    for item in provider_types:
        stats['providers_by_type'][item['provider_type']] = item['count']
    
    # Providers by region
    regions = HealthcareProvider.objects.filter(is_active=True).values(
        'region__name'
    ).annotate(count=Count('id')).order_by('-count')
    
    for item in regions:
        stats['providers_by_region'][item['region__name']] = item['count']
    
    return Response(stats)