import { api } from '@/lib/api';
import type { Wishlist } from '@/types/ecommerce';

export const wishlistApi = {
  get: () => api.get<Wishlist>('/wishlist/'),

  addProduct: (productId: string) =>
    api.post<Wishlist>('/wishlist/products/', { product_id: productId }),

  removeProduct: (productId: string) =>
    api.delete<void>(`/wishlist/products/${productId}/`),

  clear: () => api.delete<void>('/wishlist/clear/'),
};
