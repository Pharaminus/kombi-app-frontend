import { api } from '@/lib/api';
import type { Notification } from '@/types/ecommerce';

export const notificationsApi = {
  getAll: (params?: { unread?: boolean; page?: number; limit?: number }) =>
    api.get<{ results: Notification[]; count: number }>('/notifications/', params),

  markAsRead: (id: string) =>
    api.patch<Notification>(`/notifications/${id}/`, { read: true }),

  markAllAsRead: () =>
    api.post<{ message: string }>('/notifications/mark-all-read/', {}),

  delete: (id: string) =>
    api.delete<void>(`/notifications/${id}/`),

  getUnreadCount: () =>
    api.get<{ count: number }>('/notifications/unread-count/'),
};
