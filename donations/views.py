from rest_framework import viewsets, status, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db.models import Sum, Count, Avg, Q
from django.utils import timezone
from datetime import datetime, timedelta
from decimal import Decimal
from django.contrib.auth import get_user_model

from .models import (
    Donation, DonationSubscription, DonationCampaign, 
    DonorProfile, DonationImpactReport, StockDonation,
    PlannedGift, CorporatePartnership, GivingInquiry
)
from .serializers import (
    DonationSerializer, CreateDonationSerializer, DonationSubscriptionSerializer,
    CreateSubscriptionSerializer, UpdateSubscriptionSerializer, DonationCampaignSerializer,
    DonorProfileSerializer, DonationImpactReportSerializer, DonationSummarySerializer,
    PaymentIntentSerializer, StockDonationSerializer, CreateStockDonationSerializer,
    PlannedGiftSerializer, CreatePlannedGiftSerializer, CorporatePartnershipSerializer,
    CreateCorporatePartnershipSerializer, GivingInquirySerializer, CreateGivingInquirySerializer
)

User = get_user_model()


class DonationViewSet(viewsets.ModelViewSet):
    """ViewSet for managing donations"""
    queryset = Donation.objects.all()
    permission_classes = [permissions.AllowAny]  # Allow anonymous donations
    
    def get_serializer_class(self):
        if self.action == 'create':
            return CreateDonationSerializer
        return DonationSerializer
    
    def get_queryset(self):
        queryset = Donation.objects.all()
        
        # Filter by authenticated user's donations
        if self.request.user.is_authenticated and self.action in ['list', 'retrieve']:
            user_param = self.request.query_params.get('my_donations', None)
            if user_param == 'true':
                queryset = queryset.filter(donor=self.request.user)
        
        # Filter by donation type
        donation_type = self.request.query_params.get('type', None)
        if donation_type:
            queryset = queryset.filter(donation_type=donation_type)
        
        # Filter by status
        status_filter = self.request.query_params.get('status', None)
        if status_filter:
            queryset = queryset.filter(status=status_filter)
        
        # Filter by date range
        start_date = self.request.query_params.get('start_date', None)
        end_date = self.request.query_params.get('end_date', None)
        if start_date:
            queryset = queryset.filter(created_at__gte=start_date)
        if end_date:
            queryset = queryset.filter(created_at__lte=end_date)
        
        return queryset.order_by('-created_at')
    
    def create(self, request, *args, **kwargs):
        """Create a new donation"""
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        # Create the donation
        donation = serializer.save()
        
        # Update donor profile if user is authenticated
        if request.user.is_authenticated:
            self._update_donor_profile(request.user, donation)
        
        # Update campaign total if associated
        if donation.campaign:
            self._update_campaign_total(donation.campaign)
        
        return Response(
            DonationSerializer(donation).data,
            status=status.HTTP_201_CREATED
        )
    
    def _update_donor_profile(self, user, donation):
        """Update or create donor profile"""
        profile, created = DonorProfile.objects.get_or_create(user=user)
        
        # Update totals
        profile.total_donated += donation.amount
        profile.donation_count += 1
        
        # Update dates
        if created or not profile.first_donation_date:
            profile.first_donation_date = donation.created_at
        profile.last_donation_date = donation.created_at
        
        profile.save()
    
    def _update_campaign_total(self, campaign):
        """Update campaign total from completed donations"""
        total = campaign.donations.filter(status='completed').aggregate(
            total=Sum('amount')
        )['total'] or Decimal('0.00')
        campaign.current_amount = total
        campaign.save()
    
    @action(detail=False, methods=['get'])
    def summary(self, request):
        """Get donation summary statistics"""
        now = timezone.now()
        this_month_start = now.replace(day=1, hour=0, minute=0, second=0, microsecond=0)
        this_year_start = now.replace(month=1, day=1, hour=0, minute=0, second=0, microsecond=0)
        
        # Calculate statistics
        completed_donations = Donation.objects.filter(status='completed')
        
        summary_data = {
            'total_donations': completed_donations.aggregate(Sum('amount'))['amount__sum'] or Decimal('0.00'),
            'total_donors': completed_donations.values('donor').distinct().count() + 
                          completed_donations.filter(donor__isnull=True, is_anonymous=True).count(),
            'monthly_subscribers': DonationSubscription.objects.filter(status='active').count(),
            'average_donation': completed_donations.aggregate(Avg('amount'))['amount__avg'] or Decimal('0.00'),
            'this_month_donations': completed_donations.filter(
                created_at__gte=this_month_start
            ).aggregate(Sum('amount'))['amount__sum'] or Decimal('0.00'),
            'this_year_donations': completed_donations.filter(
                created_at__gte=this_year_start
            ).aggregate(Sum('amount'))['amount__sum'] or Decimal('0.00'),
        }
        
        serializer = DonationSummarySerializer(summary_data)
        return Response(serializer.data)
    
    @action(detail=False, methods=['post'])
    def create_payment_intent(self, request):
        """Create payment intent for processing donation"""
        serializer = PaymentIntentSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        # Here you would integrate with payment processors like Stripe
        # For now, return a mock response
        payment_intent_data = {
            'client_secret': f"pi_mock_{timezone.now().timestamp()}",
            'amount': serializer.validated_data['amount'],
            'currency': serializer.validated_data.get('currency', 'GHS'),
            'payment_method': serializer.validated_data['payment_method']
        }
        
        return Response(payment_intent_data, status=status.HTTP_201_CREATED)


class DonationSubscriptionViewSet(viewsets.ModelViewSet):
    """ViewSet for managing donation subscriptions"""
    queryset = DonationSubscription.objects.all()
    permission_classes = [permissions.AllowAny]  # Allow anonymous subscriptions
    
    def get_serializer_class(self):
        if self.action == 'create':
            return CreateSubscriptionSerializer
        elif self.action in ['update', 'partial_update']:
            return UpdateSubscriptionSerializer
        return DonationSubscriptionSerializer
    
    def get_queryset(self):
        queryset = DonationSubscription.objects.all()
        
        # Filter by authenticated user's subscriptions
        if self.request.user.is_authenticated:
            user_param = self.request.query_params.get('my_subscriptions', None)
            if user_param == 'true':
                queryset = queryset.filter(donor=self.request.user)
        
        # Filter by status
        status_filter = self.request.query_params.get('status', None)
        if status_filter:
            queryset = queryset.filter(status=status_filter)
        
        # Filter by frequency
        frequency = self.request.query_params.get('frequency', None)
        if frequency:
            queryset = queryset.filter(frequency=frequency)
        
        return queryset.order_by('-created_at')
    
    def create(self, request, *args, **kwargs):
        """Create a new subscription"""
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        # Create the subscription
        subscription = serializer.save()
        
        # Update donor profile if user is authenticated
        if request.user.is_authenticated:
            self._update_donor_profile(request.user)
        
        return Response(
            DonationSubscriptionSerializer(subscription).data,
            status=status.HTTP_201_CREATED
        )
    
    def _update_donor_profile(self, user):
        """Update or create donor profile for subscription"""
        profile, created = DonorProfile.objects.get_or_create(user=user)
        # Profile will be updated when actual donations are processed
        profile.save()
    
    @action(detail=True, methods=['post'])
    def pause(self, request, pk=None):
        """Pause a subscription"""
        subscription = self.get_object()
        
        if subscription.status != 'active':
            return Response(
                {'error': 'Only active subscriptions can be paused'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        subscription.status = 'paused'
        subscription.save()
        
        return Response(DonationSubscriptionSerializer(subscription).data)
    
    @action(detail=True, methods=['post'])
    def resume(self, request, pk=None):
        """Resume a paused subscription"""
        subscription = self.get_object()
        
        if subscription.status != 'paused':
            return Response(
                {'error': 'Only paused subscriptions can be resumed'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        subscription.status = 'active'
        subscription.save()
        
        return Response(DonationSubscriptionSerializer(subscription).data)
    
    @action(detail=True, methods=['post'])
    def cancel(self, request, pk=None):
        """Cancel a subscription"""
        subscription = self.get_object()
        
        if subscription.status in ['cancelled', 'expired']:
            return Response(
                {'error': 'Subscription is already cancelled or expired'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        subscription.status = 'cancelled'
        subscription.end_date = timezone.now()
        subscription.save()
        
        return Response(DonationSubscriptionSerializer(subscription).data)
    
    @action(detail=False, methods=['get'])
    def active_count(self, request):
        """Get count of active subscriptions"""
        count = DonationSubscription.objects.filter(status='active').count()
        return Response({'active_subscriptions': count})


class DonationCampaignViewSet(viewsets.ReadOnlyModelViewSet):
    """ViewSet for donation campaigns (read-only for public)"""
    queryset = DonationCampaign.objects.filter(is_active=True)
    serializer_class = DonationCampaignSerializer
    permission_classes = [permissions.AllowAny]
    
    def get_queryset(self):
        queryset = DonationCampaign.objects.filter(is_active=True)
        
        # Filter by active campaigns only by default
        include_inactive = self.request.query_params.get('include_inactive', 'false')
        if include_inactive.lower() == 'true':
            queryset = DonationCampaign.objects.all()
        
        return queryset.order_by('-created_at')


class DonorProfileViewSet(viewsets.ModelViewSet):
    """ViewSet for donor profiles"""
    queryset = DonorProfile.objects.all()
    serializer_class = DonorProfileSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        # Users can only access their own profile
        return DonorProfile.objects.filter(user=self.request.user)
    
    def get_object(self):
        # Get or create profile for current user
        profile, created = DonorProfile.objects.get_or_create(user=self.request.user)
        return profile
    
    @action(detail=False, methods=['get'])
    def my_profile(self, request):
        """Get current user's donor profile"""
        profile = self.get_object()
        serializer = self.get_serializer(profile)
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'])
    def donation_history(self, request):
        """Get donation history for current user"""
        donations = Donation.objects.filter(donor=request.user).order_by('-created_at')
        serializer = DonationSerializer(donations, many=True)
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'])
    def subscription_history(self, request):
        """Get subscription history for current user"""
        subscriptions = DonationSubscription.objects.filter(donor=request.user).order_by('-created_at')
        serializer = DonationSubscriptionSerializer(subscriptions, many=True)
        return Response(serializer.data)


class DonationImpactReportViewSet(viewsets.ReadOnlyModelViewSet):
    """ViewSet for donation impact reports (read-only for public)"""
    queryset = DonationImpactReport.objects.filter(is_published=True)
    serializer_class = DonationImpactReportSerializer
    permission_classes = [permissions.AllowAny]
    
    def get_queryset(self):
        return DonationImpactReport.objects.filter(is_published=True).order_by('-report_period_end')
    
    @action(detail=False, methods=['get'])
    def latest(self, request):
        """Get the latest published impact report"""
        try:
            latest_report = self.get_queryset().first()
            if latest_report:
                serializer = self.get_serializer(latest_report)
                return Response(serializer.data)
            else:
                return Response({'message': 'No published reports available'}, status=status.HTTP_404_NOT_FOUND)
        except Exception as e:
            return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

class StockDonationViewSet(viewsets.ModelViewSet):
    """ViewSet for managing stock donations"""
    queryset = StockDonation.objects.all()
    permission_classes = [permissions.AllowAny]  # Allow anonymous stock donations
    
    def get_serializer_class(self):
        if self.action == 'create':
            return CreateStockDonationSerializer
        return StockDonationSerializer
    
    def get_queryset(self):
        queryset = StockDonation.objects.all()
        
        # Filter by authenticated user's stock donations
        if self.request.user.is_authenticated:
            user_param = self.request.query_params.get('my_donations', None)
            if user_param == 'true':
                queryset = queryset.filter(donor=self.request.user)
        
        # Filter by status
        status_filter = self.request.query_params.get('status', None)
        if status_filter:
            queryset = queryset.filter(status=status_filter)
        
        return queryset.order_by('-created_at')
    
    def create(self, request, *args, **kwargs):
        """Create a new stock donation inquiry"""
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        # Create the stock donation
        stock_donation = serializer.save()
        
        return Response(
            StockDonationSerializer(stock_donation).data,
            status=status.HTTP_201_CREATED
        )


class PlannedGiftViewSet(viewsets.ModelViewSet):
    """ViewSet for managing planned gifts"""
    queryset = PlannedGift.objects.all()
    permission_classes = [permissions.AllowAny]  # Allow anonymous planned gifts
    
    def get_serializer_class(self):
        if self.action == 'create':
            return CreatePlannedGiftSerializer
        return PlannedGiftSerializer
    
    def get_queryset(self):
        queryset = PlannedGift.objects.all()
        
        # Filter by authenticated user's planned gifts
        if self.request.user.is_authenticated:
            user_param = self.request.query_params.get('my_gifts', None)
            if user_param == 'true':
                queryset = queryset.filter(donor=self.request.user)
        
        # Filter by gift type
        gift_type = self.request.query_params.get('gift_type', None)
        if gift_type:
            queryset = queryset.filter(gift_type=gift_type)
        
        # Filter by status
        status_filter = self.request.query_params.get('status', None)
        if status_filter:
            queryset = queryset.filter(status=status_filter)
        
        return queryset.order_by('-created_at')
    
    def create(self, request, *args, **kwargs):
        """Create a new planned gift inquiry"""
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        # Create the planned gift
        planned_gift = serializer.save()
        
        return Response(
            PlannedGiftSerializer(planned_gift).data,
            status=status.HTTP_201_CREATED
        )


class CorporatePartnershipViewSet(viewsets.ModelViewSet):
    """ViewSet for managing corporate partnerships"""
    queryset = CorporatePartnership.objects.all()
    permission_classes = [permissions.AllowAny]  # Allow public inquiries
    
    def get_serializer_class(self):
        if self.action == 'create':
            return CreateCorporatePartnershipSerializer
        return CorporatePartnershipSerializer
    
    def get_queryset(self):
        queryset = CorporatePartnership.objects.all()
        
        # Filter by partnership type
        partnership_type = self.request.query_params.get('partnership_type', None)
        if partnership_type:
            queryset = queryset.filter(partnership_type=partnership_type)
        
        # Filter by status
        status_filter = self.request.query_params.get('status', None)
        if status_filter:
            queryset = queryset.filter(status=status_filter)
        
        # Only show active partnerships for public view
        if not self.request.user.is_staff:
            queryset = queryset.filter(status='active')
        
        return queryset.order_by('-created_at')
    
    def create(self, request, *args, **kwargs):
        """Create a new corporate partnership inquiry"""
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        # Create the partnership inquiry
        partnership = serializer.save()
        
        return Response(
            CorporatePartnershipSerializer(partnership).data,
            status=status.HTTP_201_CREATED
        )


class GivingInquiryViewSet(viewsets.ModelViewSet):
    """ViewSet for managing giving inquiries"""
    queryset = GivingInquiry.objects.all()
    permission_classes = [permissions.AllowAny]  # Allow public inquiries
    
    def get_serializer_class(self):
        if self.action == 'create':
            return CreateGivingInquirySerializer
        return GivingInquirySerializer
    
    def get_queryset(self):
        # Only staff can view inquiries
        if not self.request.user.is_staff:
            return GivingInquiry.objects.none()
        
        queryset = GivingInquiry.objects.all()
        
        # Filter by inquiry type
        inquiry_type = self.request.query_params.get('inquiry_type', None)
        if inquiry_type:
            queryset = queryset.filter(inquiry_type=inquiry_type)
        
        # Filter by status
        status_filter = self.request.query_params.get('status', None)
        if status_filter:
            queryset = queryset.filter(status=status_filter)
        
        # Filter by assigned user
        assigned_to = self.request.query_params.get('assigned_to', None)
        if assigned_to:
            queryset = queryset.filter(assigned_to=assigned_to)
        
        return queryset.order_by('-created_at')
    
    def create(self, request, *args, **kwargs):
        """Create a new giving inquiry"""
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        # Create the inquiry
        inquiry = serializer.save()
        
        # Return minimal response for public submissions
        return Response(
            {'message': 'Thank you for your inquiry. We will contact you within 24 hours.'},
            status=status.HTTP_201_CREATED
        )
    
    @action(detail=True, methods=['post'], permission_classes=[permissions.IsAdminUser])
    def assign(self, request, pk=None):
        """Assign inquiry to a staff member"""
        inquiry = self.get_object()
        user_id = request.data.get('user_id')
        
        if user_id:
            try:
                user = User.objects.get(id=user_id, is_staff=True)
                inquiry.assigned_to = user
                inquiry.status = 'in_progress'
                inquiry.save()
                
                return Response(GivingInquirySerializer(inquiry).data)
            except User.DoesNotExist:
                return Response(
                    {'error': 'Invalid user ID or user is not staff'},
                    status=status.HTTP_400_BAD_REQUEST
                )
        
        return Response(
            {'error': 'User ID is required'},
            status=status.HTTP_400_BAD_REQUEST
        )