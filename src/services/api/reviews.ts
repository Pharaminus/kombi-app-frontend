import { api } from '@/lib/api';
import type { Review } from '@/types/ecommerce';

export const reviewsApi = {
  getByProduct: (productId: string, params?: { page?: number; limit?: number }) =>
    api.get<{ results: Review[]; count: number; avg_rating: number }>(
      `/products/${productId}/reviews/`,
      params
    ),

  create: (productId: string, data: { rating: number; comment: string; images?: File[] }) => {
    const formData = new FormData();
    formData.append('rating', data.rating.toString());
    formData.append('comment', data.comment);
    if (data.images) {
      data.images.forEach((image, index) => {
        formData.append(`image_${index}`, image);
      });
    }
    return api.post<Review>(`/products/${productId}/reviews/`, formData);
  },

  markHelpful: (reviewId: string) =>
    api.post<{ helpful_count: number }>(`/reviews/${reviewId}/helpful/`, {}),
};
