// Type definitions for the application

export interface Message {
  id: number;
  content: string;
  created_at: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface HealthStatus {
  status: string;
  database: string;
  timestamp: string;
}
