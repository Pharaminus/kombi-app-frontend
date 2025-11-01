import { api } from '@/lib/api';
import type { Product } from '@/types/ecommerce';

export const productsApi = {
  getAll: (params?: {
    category?: string;
    search?: string;
    min_price?: number;
    max_price?: number;
    sort?: string;
    page?: number;
    limit?: number;
  }) => api.get<{ results: Product[]; count: number }>('/products/', params),

  getById: (id: string) => api.get<Product>(`/products/${id}/`),

  getBySlug: (slug: string) => api.get<Product>(`/products/slug/${slug}/`),

  getRecommended: (productId: string) =>
    api.get<Product[]>(`/products/${productId}/recommended/`),

  search: (query: string) =>
    api.get<Product[]>('/products/search/', { q: query }),
};
