from rest_framework import serializers
from .models import Category, Seller, Product


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name', 'slug', 'description', 'image', 'parent']


class SellerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Seller
        fields = ['id', 'name', 'logo', 'rating', 'total_sales', 'verified']


class ProductSerializer(serializers.ModelSerializer):
    category = CategorySerializer(read_only=True)
    seller = SellerSerializer(read_only=True)

    class Meta:
        model = Product
        fields = ['id', 'name', 'slug', 'description', 'price', 'compare_price', 
                  'stock', 'sku', 'images', 'category', 'seller', 'rating', 
                  'review_count', 'specifications', 'created_at']


class ProductListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = ['id', 'name', 'slug', 'price', 'compare_price', 'stock', 
                  'images', 'rating', 'review_count']
