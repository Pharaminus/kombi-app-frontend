import uuid
from django.db import models
from accounts.models import User
from catalog.models import Product


class Cart(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='cart')

    class Meta:
        db_table = 'carts'

    def __str__(self):
        return f"Cart for {self.user.email}"


class CartItem(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    cart = models.ForeignKey(Cart, on_delete=models.CASCADE, related_name='items')
    product = models.ForeignKey(Product, on_delete=models.CASCADE)
    quantity = models.IntegerField(default=1)
    selected_variant = models.JSONField(null=True, blank=True)

    class Meta:
        db_table = 'cart_items'

    def __str__(self):
        return f"{self.quantity}x {self.product.name}"
