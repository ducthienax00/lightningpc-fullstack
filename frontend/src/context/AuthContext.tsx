import React, { createContext, useState, useEffect } from 'react';
import authService from '../services/authService';
import { User, AuthContextType } from '../types';

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  // === 1. STATE QUẢN LÝ DỮ LIỆU ===
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('lightning_pc_token') || null);
  const [loading, setLoading] = useState<boolean>(true);

  // === 2. GỌI API & ĐỒNG BỘ DỮ LIỆU (EFFECTS) ===
  // Tự động kiểm tra Token khi vừa tải trang để duy trì trạng thái đăng nhập
  useEffect(() => {
    const loadUserFromToken = async () => {
      const savedToken = localStorage.getItem('lightning_pc_token');
      if (!savedToken) {
        setLoading(false);
        return;
      }

      try {
        const res: any = await authService.getMe();
        if (res && res.success && res.user) {
          setUser(res.user);
        } else {
          // Token hỏng hoặc hết hạn -> xóa đi
          localStorage.removeItem('lightning_pc_token');
          setToken(null);
          setUser(null);
        }
      } catch (err) {
        console.error('Lỗi khi nạp thông tin user từ Token:', err);
        localStorage.removeItem('lightning_pc_token');
        setToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    loadUserFromToken();
  }, [token]);

  // === 3. HÀM XỬ LÝ LOGIC (HANDLERS) ===
  // Đăng nhập
  const login = async (email: string, password: string) => {
    try {
      const res: any = await authService.login({ email, password });
      if (res && res.success) {
        localStorage.setItem('lightning_pc_token', res.token);
        setToken(res.token);
        setUser(res.user);
        return { success: true, user: res.user };
      }
      return { success: false, message: res?.message || 'Đăng nhập thất bại!' };
    } catch (err: any) {
      return { success: false, message: err?.message || 'Email hoặc mật khẩu không chính xác!' };
    }
  };

  // Đăng ký
  const register = async (name: string, email: string, password: string, role = 'user') => {
    try {
      const res: any = await authService.register({ name, email, password, role });
      if (res && res.success) {
        localStorage.setItem('lightning_pc_token', res.token);
        setToken(res.token);
        setUser(res.user);
        return { success: true, user: res.user };
      }
      return { success: false, message: res?.message || 'Đăng ký thất bại!' };
    } catch (err: any) {
      return { success: false, message: err?.message || 'Đăng ký không thành công!' };
    }
  };

  // Đăng xuất
  const logout = () => {
    localStorage.removeItem('lightning_pc_token');
    setToken(null);
    setUser(null);
  };

  const isAdmin = user?.role === 'admin';
  const isAuthenticated = Boolean(user);

  // === 4. RENDER GIAO DIỆN (TSX) ===
  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        register,
        logout,
        isAdmin,
        isAuthenticated
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
