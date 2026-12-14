// === AUTH SERVICE (DỊCH VỤ GỌI API ĐĂNG KÝ, ĐĂNG NHẬP & PHÂN QUYỀN) ===
import axiosClient from './axiosClient';
import { User } from '../types';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  role?: string;
}

export interface AuthResponse {
  success: boolean;
  message?: string;
  data?: {
    user: User;
    token: string;
  };
}

const authService = {
  /**
   * Đăng nhập tài khoản
   */
  login: (credentials: LoginCredentials): Promise<AuthResponse> => {
    return axiosClient.post('/auth/login', credentials);
  },

  /**
   * Đăng ký tài khoản mới
   */
  register: (userData: RegisterData): Promise<AuthResponse> => {
    return axiosClient.post('/auth/register', userData);
  },

  /**
   * Lấy thông tin tài khoản hiện tại từ Token
   */
  getMe: (): Promise<{ success: boolean; data: User }> => {
    return axiosClient.get('/auth/me');
  },

  /**
   * Lấy danh sách toàn bộ người dùng (Dành cho Admin)
   */
  getAllUsers: (): Promise<{ success: boolean; total: number; data: User[] }> => {
    return axiosClient.get('/auth/users');
  }
};

export default authService;
