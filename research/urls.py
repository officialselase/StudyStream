from django.urls import path
from . import views

app_name = 'research'

urlpatterns = [
    # Public endpoints
    path('studies/', views.ResearchStudyListView.as_view(), name='study-list'),
    path('studies/<int:pk>/', views.ResearchStudyDetailView.as_view(), name='study-detail'),
    path('participate/', views.ResearchParticipantCreateView.as_view(), name='participate'),
    path('interest/', views.ResearchInterestCreateView.as_view(), name='register-interest'),
    path('statistics/', views.research_statistics, name='statistics'),
    path('opportunities/', views.research_opportunities_by_cancer_type, name='opportunities-by-cancer'),
    
    # Admin endpoints
    path('participants/', views.ResearchParticipantListView.as_view(), name='participant-list'),
    path('interests/', views.ResearchInterestListView.as_view(), name='interest-list'),
]