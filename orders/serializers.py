from rest_framework import serializers
from .models import Order, OrderItem
from accounts.serializers import AddressSerializer, PaymentMethodSerializer
from catalog.serializers import ProductListSerializer


class OrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = ['id', 'order', 'product', 'product_name', 'product_price', 'quantity', 'selected_variant']


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)
    shipping_address = AddressSerializer(read_only=True)
    payment_method = PaymentMethodSerializer(read_only=True)

    class Meta:
        model = Order
        fields = ['id', 'order_number', 'user', 'subtotal', 'tax', 'shipping', 
                  'total', 'status', 'payment_method', 'shipping_address', 
                  'tracking_number', 'created_at', 'updated_at', 'items']
        read_only_fields = ['id', 'order_number', 'created_at', 'updated_at']


class CreateOrderSerializer(serializers.ModelSerializer):
    class Meta:
        model = Order
        fields = ['payment_method', 'shipping_address', 'subtotal', 'tax', 'shipping', 'total']
