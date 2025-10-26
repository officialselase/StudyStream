from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'donations', views.DonationViewSet)
router.register(r'subscriptions', views.DonationSubscriptionViewSet)
router.register(r'campaigns', views.DonationCampaignViewSet)
router.register(r'donor-profiles', views.DonorProfileViewSet)
router.register(r'impact-reports', views.DonationImpactReportViewSet)
router.register(r'stock-donations', views.StockDonationViewSet)
router.register(r'planned-gifts', views.PlannedGiftViewSet)
router.register(r'corporate-partnerships', views.CorporatePartnershipViewSet)
router.register(r'giving-inquiries', views.GivingInquiryViewSet)

app_name = 'donations'

urlpatterns = [
    path('api/', include(router.urls)),
]