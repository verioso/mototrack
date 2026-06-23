import { apiService } from './api';
import { API_ENDPOINTS } from '../constants/config';
import { LoginCredentials, RegisterCredentials, AuthResponse, User } from '../types';

export const authService = {
  register: async (credentials: RegisterCredentials): Promise<AuthResponse> => {
    return apiService.post(API_ENDPOINTS.REGISTER, credentials);
  },

  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    return apiService.post(API_ENDPOINTS.LOGIN, credentials);
  },

  logout: async (): Promise<{ success: boolean; message: string }> => {
    return apiService.post(API_ENDPOINTS.LOGOUT);
  },

  updatePassword: async (data: {
    old_password: string;
    new_password: string;
  }): Promise<{ success: boolean; message: string }> => {
    return apiService.post(API_ENDPOINTS.UPDATE_PASSWORD, data);
  },
};

export const expenseService = {
  getExpenses: async (params?: {
    category?: string;
    start_date?: string;
    end_date?: string;
    search?: string;
  }) => {
    return apiService.get(API_ENDPOINTS.GET_EXPENSES, params);
  },

  addExpense: async (data: {
    category: string;
    amount: number;
    description: string;
    expense_date: string;
  }) => {
    return apiService.post(API_ENDPOINTS.ADD_EXPENSE, data);
  },

  updateExpense: async (id: number, data: any) => {
    return apiService.put(`${API_ENDPOINTS.UPDATE_EXPENSE}?id=${id}`, data);
  },

  deleteExpense: async (id: number) => {
    return apiService.delete(`${API_ENDPOINTS.DELETE_EXPENSE}?id=${id}`);
  },
};

export const reportService = {
  getReports: async (params?: {
    start_date?: string;
    end_date?: string;
    report_type?: string;
  }) => {
    return apiService.get(API_ENDPOINTS.GET_REPORTS, params);
  },
};
