import { api } from '@/lib/api';
import type { User } from '@/types/ecommerce';

export const authApi = {
  // Django SimpleJWT endpoints
  login: (email: string, password: string) =>
    api.post<{ access: string; refresh: string }>('/token/', { email, password }),

  refresh: (refresh: string) =>
    api.post<{ access: string }>('/token/refresh/', { refresh }),

  // Custom endpoints (à implémenter côté Django)
  register: (data: {
    email: string;
    password: string;
    first_name: string;
    last_name: string;
    phone?: string;
  }) => api.post<{ access: string; refresh: string; user: User }>('/auth/register/', data),

  logout: (refresh: string) =>
    api.post<void>('/auth/logout/', { refresh }),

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
