import api from './api';
import { AuthTokens, User } from '@/types';

export const authApi = {
  register: async (data: { name: string; email: string; password: string }): Promise<AuthTokens> => {
    const res = await api.post('/auth/register', data);
    return res.data.data;
  },

  login: async (data: { email: string; password: string }): Promise<AuthTokens> => {
    const res = await api.post('/auth/login', data);
    return res.data.data;
  },

  logout: async (refreshToken: string): Promise<void> => {
    await api.post('/auth/logout', { refreshToken });
  },

  refresh: async (refreshToken: string): Promise<{ accessToken: string; refreshToken: string }> => {
    const res = await api.post('/auth/refresh', { refreshToken });
    return res.data.data;
  },

  me: async (): Promise<User> => {
    const res = await api.get('/auth/me');
    return res.data.data.user;
  },
};
