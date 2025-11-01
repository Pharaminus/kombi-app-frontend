from django.urls import path
from . import views

urlpatterns = [
    path('cart/', views.get_cart, name='get_cart'),
    path('cart/items/', views.add_to_cart, name='add_to_cart'),
    path('cart/items/<uuid:item_id>/', views.update_cart_item, name='update_cart_item'),
    path('cart/items/<uuid:item_id>/remove/', views.remove_from_cart, name='remove_from_cart'),
    path('cart/clear/', views.clear_cart, name='clear_cart'),
]
