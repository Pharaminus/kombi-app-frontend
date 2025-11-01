import { api } from '@/lib/api';
import type { Cart, CartItem } from '@/types/ecommerce';

export const cartApi = {
  get: () => api.get<Cart>('/cart/'),

  addItem: (productId: string, quantity: number, variant?: Record<string, string>) =>
    api.post<CartItem>('/cart/items/', { product_id: productId, quantity, variant }),

  updateItem: (itemId: string, quantity: number) =>
    api.patch<CartItem>(`/cart/items/${itemId}/`, { quantity }),

  removeItem: (itemId: string) =>
    api.delete<void>(`/cart/items/${itemId}/`),

  clear: () => api.delete<void>('/cart/clear/'),
};
