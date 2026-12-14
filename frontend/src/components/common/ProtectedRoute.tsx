import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

interface ProtectedRouteProps {
  children: React.ReactNode;
  adminOnly?: boolean;
}

/**
 * Trạm kiểm soát bảo vệ đường dẫn (Protected Route)
 * - Nếu chưa đăng nhập: Chuyển hướng về /login
 * - Nếu yêu cầu adminOnly mà không phải role 'admin': Chuyển hướng về trang chủ
 */
const ProtectedRoute = ({ children, adminOnly = false }: ProtectedRouteProps): React.JSX.Element | null => {
  const { user, loading, isAdmin } = useAuth();

  if (loading) {
    return (
      <div className="admin-loading-container" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="cyber-spinner"></div>
        <p style={{ marginLeft: '1rem', color: 'var(--accent-cyan)' }}>Đang xác thực thông tin tài khoản...</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (adminOnly && !isAdmin) {
    alert('⚠️ Bạn không có quyền truy cập vào Trang Quản Trị Admin!');
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
