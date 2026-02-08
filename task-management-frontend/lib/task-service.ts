import apiClient from './api-client';
import {
  Task,
  CreateTaskData,
  UpdateTaskData,
  TaskFilters,
  ApiResponse,
} from '@/types';

export const taskService = {
  async getTasks(filters?: TaskFilters): Promise<{
    tasks: Task[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  }> {
    const params = new URLSearchParams();
    
    if (filters?.page) params.append('page', filters.page.toString());
    if (filters?.limit) params.append('limit', filters.limit.toString());
    if (filters?.status) params.append('status', filters.status);
    if (filters?.search) params.append('search', filters.search);

    const response = await apiClient.get<
      ApiResponse<Task[]> & {
        pagination: {
          page: number;
          limit: number;
          total: number;
          totalPages: number;
        };
      }
    >(`/tasks?${params.toString()}`);

    return {
      tasks: response.data.data || [],
      pagination: response.data.pagination || {
        page: 1,
        limit: 10,
        total: 0,
        totalPages: 0,
      },
    };
  },

  async getTaskById(id: string): Promise<Task> {
    const response = await apiClient.get<ApiResponse<Task>>(`/tasks/${id}`);
    if (!response.data.data) {
      throw new Error('Task not found');
    }
    return response.data.data;
  },

  async createTask(data: CreateTaskData): Promise<Task> {
    const response = await apiClient.post<ApiResponse<Task>>('/tasks', data);
    if (!response.data.data) {
      throw new Error('Failed to create task');
    }
    return response.data.data;
  },

  async updateTask(id: string, data: UpdateTaskData): Promise<Task> {
    const response = await apiClient.patch<ApiResponse<Task>>(
      `/tasks/${id}`,
      data
    );
    if (!response.data.data) {
      throw new Error('Failed to update task');
    }
    return response.data.data;
  },

  async deleteTask(id: string): Promise<void> {
    await apiClient.delete(`/tasks/${id}`);
  },

  async toggleTaskStatus(id: string): Promise<Task> {
    const response = await apiClient.post<ApiResponse<Task>>(
      `/tasks/${id}/toggle`
    );
    if (!response.data.data) {
      throw new Error('Failed to toggle task status');
    }
    return response.data.data;
  },
};
