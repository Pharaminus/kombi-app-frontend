from rest_framework import serializers
from .models import Review, Wishlist, WishlistItem, Notification
from accounts.serializers import UserSerializer
from catalog.serializers import ProductListSerializer


class ReviewSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)

    class Meta:
        model = Review
        fields = ['id', 'product', 'user', 'rating', 'title', 'comment', 
                  'images', 'helpful_count', 'verified_purchase', 'created_at']
        read_only_fields = ['id', 'user', 'helpful_count', 'verified_purchase', 'created_at']


class WishlistItemSerializer(serializers.ModelSerializer):
    product = ProductListSerializer(read_only=True)

    class Meta:
        model = WishlistItem
        fields = ['id', 'wishlist', 'product', 'added_at']


class WishlistSerializer(serializers.ModelSerializer):
    items = WishlistItemSerializer(many=True, read_only=True)

    class Meta:
        model = Wishlist
        fields = ['id', 'user', 'items']


class NotificationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Notification
        fields = ['id', 'user', 'type', 'title', 'message', 'link', 'read', 'created_at']
        read_only_fields = ['id', 'created_at']
