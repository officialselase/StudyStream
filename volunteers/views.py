from rest_framework import generics, status, permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from django.db.models import Sum, Count, Q
from django.utils import timezone
from datetime import timedelta
from django.contrib.auth import get_user_model

from .models import VolunteerOpportunity, VolunteerApplication, VolunteerProfile, VolunteerHours
from .serializers import (
    VolunteerOpportunitySerializer, VolunteerApplicationSerializer,
    VolunteerApplicationUpdateSerializer, VolunteerProfileSerializer,
    VolunteerHoursSerializer, VolunteerStatsSerializer
)

User = get_user_model()

class VolunteerOpportunityListView(generics.ListAPIView):
    """List all active volunteer opportunities"""
    queryset = VolunteerOpportunity.objects.filter(is_active=True)
    serializer_class = VolunteerOpportunitySerializer
    permission_classes = [permissions.AllowAny]
    
    def get_queryset(self):
        queryset = super().get_queryset()
        category = self.request.query_params.get('category')
        location = self.request.query_params.get('location')
        commitment = self.request.query_params.get('commitment')
        
        if category:
            queryset = queryset.filter(category=category)
        if location:
            queryset = queryset.filter(location=location)
        if commitment:
            queryset = queryset.filter(commitment_level=commitment)
            
        return queryset

class VolunteerOpportunityDetailView(generics.RetrieveAPIView):
    """Get details of a specific volunteer opportunity"""
    queryset = VolunteerOpportunity.objects.filter(is_active=True)
    serializer_class = VolunteerOpportunitySerializer
    permission_classes = [permissions.AllowAny]

class VolunteerApplicationCreateView(generics.CreateAPIView):
    """Create a new volunteer application"""
    serializer_class = VolunteerApplicationSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

class VolunteerApplicationListView(generics.ListAPIView):
    """List user's volunteer applications"""
    serializer_class = VolunteerApplicationSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return VolunteerApplication.objects.filter(user=self.request.user)

class VolunteerApplicationDetailView(generics.RetrieveUpdateAPIView):
    """Get or update a volunteer application"""
    serializer_class = VolunteerApplicationSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return VolunteerApplication.objects.filter(user=self.request.user)
    
    def get_serializer_class(self):
        if self.request.method == 'PATCH' and self.request.user.is_staff:
            return VolunteerApplicationUpdateSerializer
        return VolunteerApplicationSerializer

class VolunteerProfileView(generics.RetrieveUpdateAPIView):
    """Get or update volunteer profile"""
    serializer_class = VolunteerProfileSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_object(self):
        profile, created = VolunteerProfile.objects.get_or_create(
            user=self.request.user,
            defaults={'start_date': timezone.now().date()}
        )
        return profile

class VolunteerHoursListCreateView(generics.ListCreateAPIView):
    """List and create volunteer hours"""
    serializer_class = VolunteerHoursSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        if hasattr(self.request.user, 'volunteer_profile'):
            return VolunteerHours.objects.filter(volunteer=self.request.user.volunteer_profile)
        return VolunteerHours.objects.none()
    
    def perform_create(self, serializer):
        if hasattr(self.request.user, 'volunteer_profile'):
            serializer.save(volunteer=self.request.user.volunteer_profile)

@api_view(['GET'])
@permission_classes([permissions.AllowAny])
def volunteer_stats(request):
    """Get volunteer program statistics"""
    stats = {
        'total_volunteers': VolunteerProfile.objects.count(),
        'active_volunteers': VolunteerProfile.objects.filter(status='active').count(),
        'total_hours': VolunteerHours.objects.aggregate(
            total=Sum('hours')
        )['total'] or 0,
        'total_opportunities': VolunteerOpportunity.objects.filter(is_active=True).count(),
        'pending_applications': VolunteerApplication.objects.filter(status='pending').count(),
        'recent_applications': []
    }
    
    # Get recent applications (last 30 days)
    recent_date = timezone.now() - timedelta(days=30)
    recent_apps = VolunteerApplication.objects.filter(
        applied_at__gte=recent_date
    ).select_related('opportunity').order_by('-applied_at')[:5]
    
    stats['recent_applications'] = [
        {
            'id': app.id,
            'applicant_name': app.full_name,
            'opportunity': app.opportunity.title,
            'applied_at': app.applied_at,
            'status': app.status
        }
        for app in recent_apps
    ]
    
    serializer = VolunteerStatsSerializer(stats)
    return Response(serializer.data)

@api_view(['GET'])
@permission_classes([permissions.AllowAny])
def volunteer_categories(request):
    """Get available volunteer categories"""
    categories = VolunteerOpportunity.objects.filter(
        is_active=True
    ).values_list('category', flat=True).distinct()
    
    return Response({
        'categories': list(categories)
    })

@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def check_application_status(request):
    """Check if user has already applied for an opportunity"""
    opportunity_id = request.data.get('opportunity_id')
    
    if not opportunity_id:
        return Response(
            {'error': 'opportunity_id is required'}, 
            status=status.HTTP_400_BAD_REQUEST
        )
    
    try:
        application = VolunteerApplication.objects.get(
            user=request.user,
            opportunity_id=opportunity_id
        )
        return Response({
            'has_applied': True,
            'application_status': application.status,
            'applied_at': application.applied_at
        })
    except VolunteerApplication.DoesNotExist:
        return Response({
            'has_applied': False
        })

# Admin views (for staff users)
class AdminVolunteerApplicationListView(generics.ListAPIView):
    """Admin view to list all volunteer applications"""
    serializer_class = VolunteerApplicationSerializer
    permission_classes = [permissions.IsAdminUser]
    
    def get_queryset(self):
        queryset = VolunteerApplication.objects.all()
        status_filter = self.request.query_params.get('status')
        opportunity_filter = self.request.query_params.get('opportunity')
        
        if status_filter:
            queryset = queryset.filter(status=status_filter)
        if opportunity_filter:
            queryset = queryset.filter(opportunity_id=opportunity_filter)
            
        return queryset.order_by('-applied_at')

class AdminVolunteerApplicationUpdateView(generics.UpdateAPIView):
    """Admin view to update volunteer application status"""
    queryset = VolunteerApplication.objects.all()
    serializer_class = VolunteerApplicationUpdateSerializer
    permission_classes = [permissions.IsAdminUser]
    
    def perform_update(self, serializer):
        serializer.save(reviewed_by=self.request.user, reviewed_at=timezone.now())