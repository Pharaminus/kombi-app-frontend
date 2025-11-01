import { api } from '@/lib/api';
import type { Order } from '@/types/ecommerce';

export const ordersApi = {
  getAll: (params?: { page?: number; limit?: number }) =>
    api.get<{ results: Order[]; count: number }>('/orders/', params),

  getById: (id: string) => api.get<Order>(`/orders/${id}/`),

  create: (data: {
    shipping_address_id: string;
    payment_method_id: string;
    notes?: string;
  }) => api.post<Order>('/orders/', data),

  cancel: (id: string) => api.post<Order>(`/orders/${id}/cancel/`),

  requestReturn: (id: string, reason: string, items: string[]) =>
    api.post(`/orders/${id}/return/`, { reason, items }),

  track: (id: string) =>
    api.get<{
      tracking_number: string;
      status: string;
      events: Array<{
        timestamp: string;
        status: string;
        location: string;
        description: string;
      }>;
    }>(`/orders/${id}/tracking/`),
};
