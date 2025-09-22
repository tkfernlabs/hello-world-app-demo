import axios from 'axios';
import API_URL from '../config';
import { Message, HealthStatus } from '../types';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// API service functions
export const apiService = {
  // Check health status
  checkHealth: async (): Promise<HealthStatus> => {
    const response = await api.get('/api/health');
    return response.data;
  },

  // Get all messages
  getMessages: async (): Promise<Message[]> => {
    const response = await api.get('/api/messages');
    return response.data;
  },

  // Get a single message by ID
  getMessage: async (id: number): Promise<Message> => {
    const response = await api.get(`/api/messages/${id}`);
    return response.data;
  },

  // Create a new message
  createMessage: async (content: string): Promise<Message> => {
    const response = await api.post('/api/messages', { content });
    return response.data;
  },

  // Delete a message
  deleteMessage: async (id: number): Promise<void> => {
    await api.delete(`/api/messages/${id}`);
  },
};

export default apiService;
