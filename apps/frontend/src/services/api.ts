import axios from 'axios';
import type { CreateTaskData, UpdateTaskData } from '../Types/Task';
import type { Task } from '../Types/Task';

const api = axios.create({
  baseURL: import.meta.env.baseURL || 'http://localhost:3001/',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const taskAPI = {
  // Buscar todas as tasks
  getTasks: async (): Promise<Task[]> => {
    const response = await api.get<{
      data: Task[];
      meta: Record<string, unknown>;
    }>('/tasks');
    return response.data.data; // Acessa o array dentro de 'data'
  },

  // Buscar task por ID
  getTask: async (id: string): Promise<Task> => {
    const response = await api.get<{ data: Task }>(`/tasks/${id}`);
    return response.data.data; // Acessa o objeto dentro de 'data'
  },

  // Criar nova task
  createTask: async (data: CreateTaskData): Promise<Task> => {
    const response = await api.post<{ data: Task }>('/tasks', data);
    return response.data.data; // Acessa o objeto dentro de 'data'
  },

  // Atualizar task
  updateTask: async (id: string, data: UpdateTaskData): Promise<Task> => {
    const response = await api.put<{ data: Task }>(`/tasks/${id}`, data);
    return response.data.data; // Acessa o objeto dentro de 'data'
  },

  // Deletar task
  deleteTask: async (id: string): Promise<void> => {
    await api.delete(`/tasks/${id}`);
  },

  // Toggle completed status
  toggleTask: async (id: string): Promise<Task> => {
    const response = await api.patch<{ data: Task }>(`/tasks/${id}/toggle`);
    return response.data.data; // Acessa o objeto dentro de 'data'
  },
};

export default api;
