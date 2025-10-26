from django.urls import path
from . import views

urlpatterns = [
    # Categories
    path('api/content/categories/', views.ResourceCategoryListView.as_view(), name='resource-categories'),
    
    # Resources
    path('api/content/resources/', views.EducationalResourceListView.as_view(), name='resource-list'),
    path('api/content/resources/featured/', views.featured_resources, name='featured-resources'),
    path('api/content/stats/', views.resource_stats, name='resource-stats'),
    path('api/content/resources/<slug:slug>/', views.EducationalResourceDetailView.as_view(), name='resource-detail'),
    
    # User interactions
    path('api/content/resources/<int:resource_id>/like/', views.toggle_resource_like, name='toggle-resource-like'),
    path('api/content/resources/<int:resource_id>/bookmark/', views.toggle_resource_bookmark, name='toggle-resource-bookmark'),
    path('api/content/resources/<int:resource_id>/download/', views.track_download, name='track-download'),
    
    # Bookmarks
    path('api/content/bookmarks/', views.UserBookmarksView.as_view(), name='user-bookmarks'),
    
    # Feedback
    path('api/content/resources/<int:resource_id>/feedback/', views.submit_resource_feedback, name='submit-feedback'),
    path('api/content/resources/<int:resource_id>/feedback/list/', views.ResourceFeedbackListView.as_view(), name='resource-feedback'),
    
    # Clinical Trials
    path('api/content/trials/', views.ClinicalTrialListView.as_view(), name='trial-list'),
    path('api/content/trials/featured/', views.featured_trials, name='featured-trials'),
    path('api/content/trials/recruiting/', views.recruiting_trials, name='recruiting-trials'),
    path('api/content/trials/stats/', views.trial_stats, name='trial-stats'),
    path('api/content/trials/<str:nct_id>/', views.ClinicalTrialDetailView.as_view(), name='trial-detail'),
    
    # Trial interactions
    path('api/content/trials/<int:trial_id>/interest/', views.toggle_trial_interest, name='toggle-trial-interest'),
    path('api/content/trial-interests/', views.UserTrialInterestsView.as_view(), name='user-trial-interests'),
    
    # Learning Portal
    path('api/learning/courses/', views.LearningCourseListView.as_view(), name='course-list'),
    path('api/learning/courses/featured/', views.featured_courses, name='featured-courses'),
    path('api/learning/courses/<slug:slug>/', views.LearningCourseDetailView.as_view(), name='course-detail'),
    path('api/learning/courses/<int:course_id>/enroll/', views.toggle_course_enrollment, name='toggle-course-enrollment'),
    path('api/learning/courses/<int:course_id>/rate/', views.submit_course_rating, name='submit-course-rating'),
    path('api/learning/lessons/<int:lesson_id>/progress/', views.update_lesson_progress, name='update-lesson-progress'),
    path('api/learning/enrollments/', views.UserCourseEnrollmentsView.as_view(), name='user-course-enrollments'),
    
    # Learning Materials
    path('api/learning/materials/', views.LearningMaterialListView.as_view(), name='material-list'),
    path('api/learning/materials/featured/', views.featured_materials, name='featured-materials'),
    path('api/learning/materials/<slug:slug>/', views.LearningMaterialDetailView.as_view(), name='material-detail'),
    path('api/learning/materials/<int:material_id>/download/', views.track_material_download, name='track-material-download'),
    
    # Learning Portal Stats
    path('api/learning/stats/', views.learning_portal_stats, name='learning-portal-stats'),
    
    # Educational Materials Ordering
    path('api/materials/catalog/', views.OrderableMaterialListView.as_view(), name='orderable-material-list'),
    path('api/materials/catalog/featured/', views.featured_orderable_materials, name='featured-orderable-materials'),
    path('api/materials/catalog/new/', views.new_orderable_materials, name='new-orderable-materials'),
    path('api/materials/catalog/stats/', views.material_catalog_stats, name='material-catalog-stats'),
    path('api/materials/catalog/<slug:slug>/', views.OrderableMaterialDetailView.as_view(), name='orderable-material-detail'),
    
    # Material Orders
    path('api/materials/orders/', views.MaterialOrderListView.as_view(), name='material-order-list'),
    path('api/materials/orders/create/', views.CreateMaterialOrderView.as_view(), name='create-material-order'),
    path('api/materials/orders/<str:order_number>/', views.MaterialOrderDetailView.as_view(), name='material-order-detail'),
    path('api/materials/orders/<str:order_number>/cancel/', views.cancel_material_order, name='cancel-material-order'),
    path('api/materials/orders/<str:order_number>/history/', views.order_status_history, name='order-status-history'),
    
    # Material Wishlist
    path('api/materials/wishlist/', views.MaterialWishlistView.as_view(), name='material-wishlist'),
    path('api/materials/<int:material_id>/wishlist/', views.toggle_material_wishlist, name='toggle-material-wishlist'),
    
    # Virtual Programs
    path('api/virtual-programs/', views.VirtualProgramListView.as_view(), name='virtual-program-list'),
    path('api/virtual-programs/featured/', views.featured_virtual_programs, name='featured-virtual-programs'),
    path('api/virtual-programs/upcoming/', views.upcoming_virtual_programs, name='upcoming-virtual-programs'),
    path('api/virtual-programs/live/', views.live_virtual_programs, name='live-virtual-programs'),
    path('api/virtual-programs/stats/', views.virtual_programs_stats, name='virtual-programs-stats'),
    path('api/virtual-programs/<slug:slug>/', views.VirtualProgramDetailView.as_view(), name='virtual-program-detail'),
    
    # Program Registration
    path('api/virtual-programs/<int:program_id>/register/', views.toggle_program_registration, name='toggle-program-registration'),
    path('api/program-registrations/', views.UserProgramRegistrationsView.as_view(), name='user-program-registrations'),
    path('api/program-registrations/<int:registration_id>/', views.update_program_registration, name='update-program-registration'),
    
    # Program Series
    path('api/program-series/', views.ProgramSeriesListView.as_view(), name='program-series-list'),
    path('api/program-series/<slug:slug>/', views.ProgramSeriesDetailView.as_view(), name='program-series-detail'),
    path('api/program-series/<int:series_id>/follow/', views.toggle_series_follow, name='toggle-series-follow'),
    path('api/series-follows/', views.UserSeriesFollowsView.as_view(), name='user-series-follows'),
    
    # Healthy Recipes
    path('api/recipes/categories/', views.RecipeCategoryListView.as_view(), name='recipe-categories'),
    path('api/recipes/', views.RecipeListView.as_view(), name='recipe-list'),
    path('api/recipes/<slug:slug>/', views.RecipeDetailView.as_view(), name='recipe-detail'),
    
    # Recipe Ratings
    path('api/recipes/<int:recipe_id>/ratings/', views.RecipeRatingListView.as_view(), name='recipe-ratings'),
    path('api/recipes/<int:recipe_id>/rate/', views.submit_recipe_rating, name='submit-recipe-rating'),
    path('api/recipes/<int:recipe_id>/rate/delete/', views.delete_recipe_rating, name='delete-recipe-rating'),
    
    # Events
    path('api/events/categories/', views.EventCategoryListView.as_view(), name='event-categories'),
    path('api/events/', views.EventListView.as_view(), name='event-list'),
    path('api/events/calendar/', views.event_calendar_data, name='event-calendar-data'),
    path('api/events/<slug:slug>/', views.EventDetailView.as_view(), name='event-detail'),
    
    # Event Registration
    path('api/events/<slug:event_slug>/register/', views.register_for_event, name='register-for-event'),
    path('api/events/<slug:event_slug>/cancel-registration/', views.cancel_event_registration, name='cancel-event-registration'),
    path('api/event-registrations/', views.UserEventRegistrationsView.as_view(), name='user-event-registrations'),
    
    # Event Wishlist
    path('api/events/<slug:event_slug>/wishlist/', views.add_event_to_wishlist, name='add-event-to-wishlist'),
    path('api/events/<slug:event_slug>/remove-wishlist/', views.remove_event_from_wishlist, name='remove-event-from-wishlist'),
    path('api/event-wishlist/', views.UserEventWishlistView.as_view(), name='user-event-wishlist'),
    
    # Event Feedback
    path('api/events/<slug:event_slug>/feedback/', views.submit_event_feedback, name='submit-event-feedback'),
]