from django.urls import path
from . import views

app_name = 'providers'

urlpatterns = [
    # List endpoints
    path('specialties/', views.SpecialtyListView.as_view(), name='specialty-list'),
    path('regions/', views.RegionListView.as_view(), name='region-list'),
    path('providers/', views.HealthcareProviderListView.as_view(), name='provider-list'),
    
    # Detail endpoints
    path('providers/<int:pk>/', views.HealthcareProviderDetailView.as_view(), name='provider-detail'),
    
    # Rating endpoints
    path('providers/<int:provider_id>/rate/', views.CreateProviderRatingView.as_view(), name='create-rating'),
    
    # Utility endpoints
    path('search-suggestions/', views.provider_search_suggestions, name='search-suggestions'),
    path('statistics/', views.provider_statistics, name='statistics'),
]