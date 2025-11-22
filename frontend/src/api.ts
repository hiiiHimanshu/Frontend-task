import axios from 'axios';
import type { AuthResponse, Task, TaskStatus, User } from './types';

const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

export const client = axios.create({
  baseURL,
  withCredentials: true,
});

export async function signup(name: string, email: string, password: string): Promise<AuthResponse> {
  const { data } = await client.post<AuthResponse>('/auth/signup', { name, email, password });
  return data;
}

export async function login(email: string, password: string): Promise<AuthResponse> {
  const { data } = await client.post<AuthResponse>('/auth/login', { email, password });
  return data;
}

export async function logout(): Promise<void> {
  await client.post('/auth/logout');
}

export async function fetchProfile(): Promise<User> {
  const { data } = await client.get<{ user: User }>('/profile');
  return data.user;
}

export async function updateProfile(payload: Partial<User>): Promise<User> {
  const { data } = await client.put<{ user: User }>('/profile', payload);
  return data.user;
}

export async function fetchTasks(filters?: { status?: TaskStatus; search?: string }): Promise<Task[]> {
  const { data } = await client.get<{ tasks: Task[] }>('/tasks', { params: filters });
  return data.tasks;
}

export async function createTask(payload: { title: string; description?: string; status?: TaskStatus }): Promise<Task> {
  const { data } = await client.post<{ task: Task }>('/tasks', payload);
  return data.task;
}

export async function updateTask(
  id: number,
  payload: Partial<{ title: string; description: string; status: TaskStatus }>
): Promise<Task> {
  const { data } = await client.put<{ task: Task }>(`/tasks/${id}`, payload);
  return data.task;
}

export async function deleteTask(id: number): Promise<void> {
  await client.delete(`/tasks/${id}`);
}
