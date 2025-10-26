from django.db.models.signals import post_save, post_delete
from django.dispatch import receiver
from django.utils import timezone
from django.db import models
from decimal import Decimal
from .models import Donation, DonationSubscription, DonorProfile, DonationCampaign


@receiver(post_save, sender=Donation)
def update_donor_profile_on_donation(sender, instance, created, **kwargs):
    """Update donor profile when a donation is created or updated"""
    if instance.donor and instance.status == 'completed':
        profile, profile_created = DonorProfile.objects.get_or_create(user=instance.donor)
        
        if created:
            # New completed donation
            profile.total_donated += instance.amount
            profile.donation_count += 1
            
            if profile_created or not profile.first_donation_date:
                profile.first_donation_date = instance.created_at
            profile.last_donation_date = instance.created_at
            
        else:
            # Donation status changed - recalculate totals
            completed_donations = Donation.objects.filter(
                donor=instance.donor, 
                status='completed'
            )
            
            profile.total_donated = completed_donations.aggregate(
                total=models.Sum('amount')
            )['total'] or Decimal('0.00')
            
            profile.donation_count = completed_donations.count()
            
            # Update dates
            first_donation = completed_donations.order_by('created_at').first()
            last_donation = completed_donations.order_by('-created_at').first()
            
            profile.first_donation_date = first_donation.created_at if first_donation else None
            profile.last_donation_date = last_donation.created_at if last_donation else None
        
        profile.save()


@receiver(post_save, sender=Donation)
def update_campaign_total_on_donation(sender, instance, created, **kwargs):
    """Update campaign total when a donation is created or updated"""
    if instance.campaign:
        # Recalculate campaign total from all completed donations
        total = instance.campaign.donations.filter(status='completed').aggregate(
            total=models.Sum('amount')
        )['total'] or Decimal('0.00')
        
        instance.campaign.current_amount = total
        instance.campaign.save()


@receiver(post_delete, sender=Donation)
def update_totals_on_donation_delete(sender, instance, **kwargs):
    """Update totals when a donation is deleted"""
    # Update donor profile
    if instance.donor and instance.status == 'completed':
        try:
            profile = DonorProfile.objects.get(user=instance.donor)
            
            # Recalculate totals
            completed_donations = Donation.objects.filter(
                donor=instance.donor, 
                status='completed'
            )
            
            profile.total_donated = completed_donations.aggregate(
                total=models.Sum('amount')
            )['total'] or Decimal('0.00')
            
            profile.donation_count = completed_donations.count()
            
            # Update dates
            first_donation = completed_donations.order_by('created_at').first()
            last_donation = completed_donations.order_by('-created_at').first()
            
            profile.first_donation_date = first_donation.created_at if first_donation else None
            profile.last_donation_date = last_donation.created_at if last_donation else None
            
            profile.save()
        except DonorProfile.DoesNotExist:
            pass
    
    # Update campaign total
    if instance.campaign:
        total = instance.campaign.donations.filter(status='completed').aggregate(
            total=models.Sum('amount')
        )['total'] or Decimal('0.00')
        
        instance.campaign.current_amount = total
        instance.campaign.save()


@receiver(post_save, sender=DonationSubscription)
def create_donor_profile_on_subscription(sender, instance, created, **kwargs):
    """Create donor profile when a subscription is created"""
    if created and instance.donor:
        DonorProfile.objects.get_or_create(user=instance.donor)