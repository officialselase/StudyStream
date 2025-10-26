from django.urls import path
from . import views

urlpatterns = [
    # Public endpoints
    path('opportunities/', views.VolunteerOpportunityListView.as_view(), name='volunteer-opportunities'),
    path('opportunities/<int:pk>/', views.VolunteerOpportunityDetailView.as_view(), name='volunteer-opportunity-detail'),
    path('stats/', views.volunteer_stats, name='volunteer-stats'),
    path('categories/', views.volunteer_categories, name='volunteer-categories'),
    
    # User endpoints (authenticated)
    path('applications/', views.VolunteerApplicationListView.as_view(), name='volunteer-applications'),
    path('applications/create/', views.VolunteerApplicationCreateView.as_view(), name='volunteer-application-create'),
    path('applications/<int:pk>/', views.VolunteerApplicationDetailView.as_view(), name='volunteer-application-detail'),
    path('applications/check-status/', views.check_application_status, name='check-application-status'),
    
    path('profile/', views.VolunteerProfileView.as_view(), name='volunteer-profile'),
    path('hours/', views.VolunteerHoursListCreateView.as_view(), name='volunteer-hours'),
    
    # Admin endpoints
    path('admin/applications/', views.AdminVolunteerApplicationListView.as_view(), name='admin-volunteer-applications'),
    path('admin/applications/<int:pk>/', views.AdminVolunteerApplicationUpdateView.as_view(), name='admin-volunteer-application-update'),
]