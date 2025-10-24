from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'categories', views.ForumCategoryViewSet)
router.register(r'posts', views.ForumPostViewSet, basename='forumpost')
router.register(r'reports', views.PostReportViewSet)

urlpatterns = [
    path('', include(router.urls)),
]