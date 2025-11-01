import { api } from '@/lib/api';
import type { User } from '@/types/ecommerce';

export const authApi = {
  login: (email: string, password: string) =>
    api.post<{ token: string; user: User }>('/auth/login/', { email, password }),

  register: (data: {
    email: string;
    password: string;
    first_name: string;
    last_name: string;
    phone?: string;
  }) => api.post<{ token: string; user: User }>('/auth/register/', data),

  logout: () => api.post<void>('/auth/logout/', {}),

  verifyEmail: (token: string) =>
    api.post<{ message: string }>('/auth/verify-email/', { token }),

  requestPasswordReset: (email: string) =>
    api.post<{ message: string }>('/auth/password-reset/', { email }),

  resetPassword: (token: string, password: string) =>
    api.post<{ message: string }>('/auth/password-reset/confirm/', {
      token,
      password,
    }),

  getCurrentUser: () => api.get<User>('/auth/me/'),

  updateProfile: (data: Partial<User>) =>
    api.patch<User>('/auth/me/', data),
};
