import api from './api';
import { Task, PaginatedTasks, TaskFilters, CreateTaskInput, UpdateTaskInput } from '@/types';

export const tasksApi = {
  getAll: async (filters: TaskFilters = {}): Promise<PaginatedTasks> => {
    const params = new URLSearchParams();
    if (filters.search) params.set('search', filters.search);
    if (filters.status) params.set('status', filters.status);
    if (filters.priority) params.set('priority', filters.priority);
    if (filters.sortBy) params.set('sortBy', filters.sortBy);
    if (filters.sortOrder) params.set('sortOrder', filters.sortOrder);
    if (filters.page) params.set('page', String(filters.page));
    if (filters.limit) params.set('limit', String(filters.limit));
    const res = await api.get(`/tasks?${params.toString()}`);
    return res.data;
  },

  getById: async (id: string): Promise<Task> => {
    const res = await api.get(`/tasks/${id}`);
    return res.data.data;
  },

  create: async (data: CreateTaskInput): Promise<Task> => {
    const res = await api.post('/tasks', data);
    return res.data.data;
  },

  update: async (id: string, data: UpdateTaskInput): Promise<Task> => {
    const res = await api.patch(`/tasks/${id}`, data);
    return res.data.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/tasks/${id}`);
  },

  toggle: async (id: string): Promise<Task> => {
    const res = await api.patch(`/tasks/${id}/toggle`);
    return res.data.data;
  },
};
