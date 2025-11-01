from django.urls import path
from . import views

urlpatterns = [
    path('reviews/product/<uuid:product_id>/', views.get_product_reviews, name='get_product_reviews'),
    path('reviews/create/', views.create_review, name='create_review'),
    path('reviews/<uuid:review_id>/helpful/', views.mark_review_helpful, name='mark_review_helpful'),
    
    path('wishlist/', views.get_wishlist, name='get_wishlist'),
    path('wishlist/add/', views.add_to_wishlist, name='add_to_wishlist'),
    path('wishlist/remove/<uuid:product_id>/', views.remove_from_wishlist, name='remove_from_wishlist'),
    path('wishlist/clear/', views.clear_wishlist, name='clear_wishlist'),
    
    path('notifications/', views.get_notifications, name='get_notifications'),
    path('notifications/<uuid:notification_id>/read/', views.mark_notification_read, name='mark_notification_read'),
    path('notifications/read-all/', views.mark_all_notifications_read, name='mark_all_notifications_read'),
    path('notifications/<uuid:notification_id>/', views.delete_notification, name='delete_notification'),
    path('notifications/unread-count/', views.get_unread_notifications_count, name='get_unread_notifications_count'),
]
