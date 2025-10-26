from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import (
    Donation, DonationSubscription, DonationCampaign, 
    DonorProfile, DonationImpactReport, StockDonation,
    PlannedGift, CorporatePartnership, GivingInquiry
)
from decimal import Decimal

User = get_user_model()


class DonationCampaignSerializer(serializers.ModelSerializer):
    progress_percentage = serializers.ReadOnlyField()
    
    class Meta:
        model = DonationCampaign
        fields = [
            'id', 'name', 'description', 'goal_amount', 'current_amount',
            'progress_percentage', 'start_date', 'end_date', 'is_active',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'current_amount', 'created_at', 'updated_at']


class DonationSerializer(serializers.ModelSerializer):
    donor_display_name = serializers.ReadOnlyField()
    net_amount = serializers.ReadOnlyField()
    
    class Meta:
        model = Donation
        fields = [
            'id', 'amount', 'donation_type', 'payment_method', 'status',
            'donor_first_name', 'donor_last_name', 'donor_email', 'donor_phone',
            'is_anonymous', 'dedication_type', 'dedication_name', 'dedication_message',
            'send_updates', 'payment_processor_id', 'payment_processor_fee',
            'campaign', 'subscription', 'donor_display_name', 'net_amount',
            'created_at', 'updated_at'
        ]
        read_only_fields = [
            'id', 'donor_display_name', 'net_amount', 'payment_processor_id',
            'payment_processor_fee', 'created_at', 'updated_at'
        ]

    def validate_amount(self, value):
        if value < Decimal('1.00'):
            raise serializers.ValidationError("Minimum donation amount is GH₵1.00")
        if value > Decimal('100000.00'):
            raise serializers.ValidationError("Maximum donation amount is GH₵100,000.00")
        return value

    def validate(self, data):
        # If not anonymous, require donor information
        if not data.get('is_anonymous', False):
            if not data.get('donor_first_name'):
                raise serializers.ValidationError("First name is required for non-anonymous donations")
            if not data.get('donor_email'):
                raise serializers.ValidationError("Email is required for non-anonymous donations")
        
        # Validate dedication information
        if data.get('dedication_type') != 'none':
            if not data.get('dedication_name'):
                raise serializers.ValidationError("Dedication name is required when dedication type is specified")
        
        return data


class CreateDonationSerializer(serializers.ModelSerializer):
    """Serializer for creating new donations"""
    
    class Meta:
        model = Donation
        fields = [
            'amount', 'donation_type', 'payment_method',
            'donor_first_name', 'donor_last_name', 'donor_email', 'donor_phone',
            'is_anonymous', 'dedication_type', 'dedication_name', 'dedication_message',
            'send_updates', 'campaign'
        ]

    def validate_amount(self, value):
        if value < Decimal('1.00'):
            raise serializers.ValidationError("Minimum donation amount is GH₵1.00")
        if value > Decimal('100000.00'):
            raise serializers.ValidationError("Maximum donation amount is GH₵100,000.00")
        return value

    def create(self, validated_data):
        # Set donor if user is authenticated
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            validated_data['donor'] = request.user
        
        return super().create(validated_data)


class DonationSubscriptionSerializer(serializers.ModelSerializer):
    donor_display_name = serializers.ReadOnlyField()
    total_donated = serializers.ReadOnlyField()
    annual_amount = serializers.ReadOnlyField()
    
    class Meta:
        model = DonationSubscription
        fields = [
            'id', 'amount', 'frequency', 'status', 'donor_first_name', 'donor_last_name',
            'donor_email', 'donor_phone', 'is_anonymous', 'payment_method',
            'dedication_type', 'dedication_name', 'dedication_message', 'send_updates',
            'start_date', 'next_payment_date', 'last_payment_date', 'end_date',
            'campaign', 'donor_display_name', 'total_donated', 'annual_amount',
            'created_at', 'updated_at'
        ]
        read_only_fields = [
            'id', 'donor_display_name', 'total_donated', 'annual_amount',
            'start_date', 'last_payment_date', 'payment_processor_subscription_id',
            'created_at', 'updated_at'
        ]

    def validate_amount(self, value):
        if value < Decimal('5.00'):
            raise serializers.ValidationError("Minimum monthly donation amount is GH₵5.00")
        if value > Decimal('50000.00'):
            raise serializers.ValidationError("Maximum monthly donation amount is GH₵50,000.00")
        return value


class CreateSubscriptionSerializer(serializers.ModelSerializer):
    """Serializer for creating new subscriptions"""
    
    class Meta:
        model = DonationSubscription
        fields = [
            'amount', 'frequency', 'payment_method',
            'donor_first_name', 'donor_last_name', 'donor_email', 'donor_phone',
            'is_anonymous', 'dedication_type', 'dedication_name', 'dedication_message',
            'send_updates', 'campaign'
        ]

    def validate_amount(self, value):
        if value < Decimal('5.00'):
            raise serializers.ValidationError("Minimum subscription amount is GH₵5.00")
        if value > Decimal('50000.00'):
            raise serializers.ValidationError("Maximum subscription amount is GH₵50,000.00")
        return value

    def create(self, validated_data):
        # Set donor if user is authenticated
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            validated_data['donor'] = request.user
        
        # Set next payment date based on frequency
        from datetime import datetime, timedelta
        from dateutil.relativedelta import relativedelta
        
        now = datetime.now()
        if validated_data.get('frequency') == 'monthly':
            validated_data['next_payment_date'] = now + relativedelta(months=1)
        elif validated_data.get('frequency') == 'quarterly':
            validated_data['next_payment_date'] = now + relativedelta(months=3)
        else:  # annually
            validated_data['next_payment_date'] = now + relativedelta(years=1)
        
        return super().create(validated_data)


class UpdateSubscriptionSerializer(serializers.ModelSerializer):
    """Serializer for updating subscription preferences"""
    
    class Meta:
        model = DonationSubscription
        fields = [
            'amount', 'frequency', 'status', 'send_updates',
            'dedication_type', 'dedication_name', 'dedication_message'
        ]

    def validate_amount(self, value):
        if value < Decimal('5.00'):
            raise serializers.ValidationError("Minimum subscription amount is GH₵5.00")
        if value > Decimal('50000.00'):
            raise serializers.ValidationError("Maximum subscription amount is GH₵50,000.00")
        return value

    def validate_status(self, value):
        # Only allow certain status transitions
        if self.instance:
            current_status = self.instance.status
            allowed_transitions = {
                'active': ['paused', 'cancelled'],
                'paused': ['active', 'cancelled'],
                'cancelled': [],  # Cannot reactivate cancelled subscriptions
                'expired': []     # Cannot modify expired subscriptions
            }
            
            if value not in allowed_transitions.get(current_status, []) and value != current_status:
                raise serializers.ValidationError(f"Cannot change status from {current_status} to {value}")
        
        return value


class DonorProfileSerializer(serializers.ModelSerializer):
    recognition_tier = serializers.ReadOnlyField()
    user_display_name = serializers.CharField(source='user.get_full_name', read_only=True)
    
    class Meta:
        model = DonorProfile
        fields = [
            'preferred_payment_method', 'communication_preferences', 'recognition_level',
            'total_donated', 'first_donation_date', 'last_donation_date', 'donation_count',
            'recognition_tier', 'user_display_name', 'created_at', 'updated_at'
        ]
        read_only_fields = [
            'total_donated', 'first_donation_date', 'last_donation_date', 'donation_count',
            'recognition_tier', 'user_display_name', 'created_at', 'updated_at'
        ]


class DonationImpactReportSerializer(serializers.ModelSerializer):
    class Meta:
        model = DonationImpactReport
        fields = [
            'id', 'title', 'description', 'report_period_start', 'report_period_end',
            'patients_supported', 'resources_distributed', 'counseling_sessions',
            'transportation_assistance', 'total_donations_received', 'total_expenses',
            'report_content', 'report_file', 'is_published', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']


class DonationSummarySerializer(serializers.Serializer):
    """Serializer for donation summary statistics"""
    total_donations = serializers.DecimalField(max_digits=12, decimal_places=2)
    total_donors = serializers.IntegerField()
    monthly_subscribers = serializers.IntegerField()
    average_donation = serializers.DecimalField(max_digits=10, decimal_places=2)
    this_month_donations = serializers.DecimalField(max_digits=12, decimal_places=2)
    this_year_donations = serializers.DecimalField(max_digits=12, decimal_places=2)


class PaymentIntentSerializer(serializers.Serializer):
    """Serializer for payment processing"""
    amount = serializers.DecimalField(max_digits=10, decimal_places=2)
    payment_method = serializers.ChoiceField(choices=Donation.PAYMENT_METHOD_CHOICES)
    donation_type = serializers.ChoiceField(choices=Donation.DONATION_TYPE_CHOICES)
    currency = serializers.CharField(default='GHS')
    
    def validate_amount(self, value):
        if value < Decimal('1.00'):
            raise serializers.ValidationError("Minimum amount is GH₵1.00")
        if value > Decimal('100000.00'):
            raise serializers.ValidationError("Maximum amount is GH₵100,000.00")
        return value

class StockDonationSerializer(serializers.ModelSerializer):
    donor_display_name = serializers.ReadOnlyField()
    
    class Meta:
        model = StockDonation
        fields = [
            'id', 'stock_symbol', 'stock_name', 'stock_type', 'number_of_shares',
            'estimated_value', 'final_value', 'donor_first_name', 'donor_last_name',
            'donor_email', 'donor_phone', 'is_anonymous', 'broker_name', 'broker_contact',
            'account_number', 'transfer_date', 'received_date', 'sale_date', 'status',
            'dedication_type', 'dedication_name', 'dedication_message', 'notes',
            'donor_display_name', 'created_at', 'updated_at'
        ]
        read_only_fields = [
            'id', 'donor_display_name', 'final_value', 'received_date', 'sale_date',
            'created_at', 'updated_at'
        ]

    def create(self, validated_data):
        # Set donor if user is authenticated
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            validated_data['donor'] = request.user
        
        return super().create(validated_data)


class CreateStockDonationSerializer(serializers.ModelSerializer):
    """Serializer for creating new stock donations"""
    
    class Meta:
        model = StockDonation
        fields = [
            'stock_symbol', 'stock_name', 'stock_type', 'number_of_shares',
            'estimated_value', 'donor_first_name', 'donor_last_name',
            'donor_email', 'donor_phone', 'is_anonymous', 'broker_name',
            'broker_contact', 'account_number', 'dedication_type',
            'dedication_name', 'dedication_message'
        ]

    def validate_estimated_value(self, value):
        if value < Decimal('100.00'):
            raise serializers.ValidationError("Minimum stock donation value is GH₵100.00")
        return value

    def create(self, validated_data):
        # Set donor if user is authenticated
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            validated_data['donor'] = request.user
        
        return super().create(validated_data)


class PlannedGiftSerializer(serializers.ModelSerializer):
    donor_display_name = serializers.ReadOnlyField()
    
    class Meta:
        model = PlannedGift
        fields = [
            'id', 'gift_type', 'estimated_value', 'percentage_of_estate',
            'donor_first_name', 'donor_last_name', 'donor_email', 'donor_phone',
            'is_anonymous', 'attorney_name', 'attorney_contact', 'document_date',
            'status', 'recognition_preference', 'dedication_type', 'dedication_name',
            'dedication_message', 'notes', 'donor_display_name', 'created_at', 'updated_at'
        ]
        read_only_fields = [
            'id', 'donor_display_name', 'created_at', 'updated_at'
        ]

    def create(self, validated_data):
        # Set donor if user is authenticated
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            validated_data['donor'] = request.user
        
        return super().create(validated_data)


class CreatePlannedGiftSerializer(serializers.ModelSerializer):
    """Serializer for creating new planned gifts"""
    
    class Meta:
        model = PlannedGift
        fields = [
            'gift_type', 'estimated_value', 'percentage_of_estate',
            'donor_first_name', 'donor_last_name', 'donor_email', 'donor_phone',
            'is_anonymous', 'attorney_name', 'attorney_contact', 'document_date',
            'recognition_preference', 'dedication_type', 'dedication_name',
            'dedication_message'
        ]

    def create(self, validated_data):
        # Set donor if user is authenticated
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            validated_data['donor'] = request.user
        
        return super().create(validated_data)


class CorporatePartnershipSerializer(serializers.ModelSerializer):
    class Meta:
        model = CorporatePartnership
        fields = [
            'id', 'company_name', 'company_website', 'company_size',
            'primary_contact_name', 'primary_contact_title', 'primary_contact_email',
            'primary_contact_phone', 'partnership_type', 'annual_commitment',
            'partnership_duration', 'start_date', 'end_date', 'recognition_level',
            'benefits_provided', 'status', 'notes', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']

    def validate_annual_commitment(self, value):
        if value and value < Decimal('1000.00'):
            raise serializers.ValidationError("Minimum annual commitment is GH₵1,000.00")
        return value


class CreateCorporatePartnershipSerializer(serializers.ModelSerializer):
    """Serializer for creating new corporate partnerships"""
    
    class Meta:
        model = CorporatePartnership
        fields = [
            'company_name', 'company_website', 'company_size',
            'primary_contact_name', 'primary_contact_title', 'primary_contact_email',
            'primary_contact_phone', 'partnership_type', 'annual_commitment',
            'partnership_duration', 'benefits_provided'
        ]

    def validate_annual_commitment(self, value):
        if value and value < Decimal('1000.00'):
            raise serializers.ValidationError("Minimum annual commitment is GH₵1,000.00")
        return value


class GivingInquirySerializer(serializers.ModelSerializer):
    class Meta:
        model = GivingInquiry
        fields = [
            'id', 'name', 'email', 'phone', 'inquiry_type', 'message',
            'status', 'assigned_to', 'follow_up_date', 'notes', 'created_at', 'updated_at'
        ]
        read_only_fields = [
            'id', 'status', 'assigned_to', 'follow_up_date', 'notes',
            'created_at', 'updated_at'
        ]


class CreateGivingInquirySerializer(serializers.ModelSerializer):
    """Serializer for creating new giving inquiries"""
    
    class Meta:
        model = GivingInquiry
        fields = ['name', 'email', 'phone', 'inquiry_type', 'message']

    def validate_message(self, value):
        if len(value.strip()) < 10:
            raise serializers.ValidationError("Message must be at least 10 characters long")
        return value