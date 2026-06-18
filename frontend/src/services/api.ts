// API client service
import axios, { AxiosInstance } from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add interceptor for authentication token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const dashboardAPI = {
  getStats: () => api.get('/api/dashboard/stats'),
  getAlerts: () => api.get('/api/dashboard/alerts'),
  getHealth: () => api.get('/health'),
};

export const ticketAPI = {
  getTickets: (skip = 0, limit = 10, status?: string) =>
    api.get('/api/tickets', { params: { skip, limit, status } }),
  getTicket: (id: number) => api.get(`/api/tickets/${id}`),
  createTicket: (data: any) => api.post('/api/tickets', data),
  updateTicket: (id: number, data: any) => api.put(`/api/tickets/${id}`, data),
  deleteTicket: (id: number) => api.delete(`/api/tickets/${id}`),
};

export const userAPI = {
  getUsers: (skip = 0, limit = 10) =>
    api.get('/api/users', { params: { skip, limit } }),
  getUser: (id: number) => api.get(`/api/users/${id}`),
  createUser: (data: any) => api.post('/api/users', data),
};

export default api;
