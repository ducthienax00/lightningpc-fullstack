import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Grid, Wrench, ShoppingCart, User } from 'lucide-react';
import { useMobileMenu } from '../../context/MobileMenuContext';
import { useCart } from '../../hooks/useCart';
import { useAuth } from '../../hooks/useAuth';

const MobileBottomNav: React.FC = () => {
  const { toggleMenu, isOpen } = useMobileMenu();
  const { totalItems, setIsCartOpen } = useCart();
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  // Ẩn thanh bottom nav khi đang ở màn hình Quản trị Admin
  if (location.pathname.startsWith('/admin')) {
    return null;
  }

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="mobile-bottom-nav" aria-label="Thanh điều hướng di động">
      {/* 1. Trang Chủ */}
      <Link to="/" className={`bottom-nav-item ${isActive('/') ? 'active' : ''}`}>
        <Home size={20} />
        <span>Trang chủ</span>
      </Link>

      {/* 2. Danh Mục (Bật Drawer) */}
      <button
        type="button"
        onClick={toggleMenu}
        className={`bottom-nav-item ${isOpen ? 'active' : ''}`}
      >
        <Grid size={20} />
        <span>Danh mục</span>
      </button>

      {/* 3. Nút Nổi Bật Trung Tâm: Build PC */}
      <Link
        to="/builder"
        className={`bottom-nav-item builder-highlight ${isActive('/builder') ? 'active' : ''}`}
      >
        <div className="builder-highlight-circle">
          <Wrench size={20} />
        </div>
        <span>Build PC</span>
      </Link>

      {/* 4. Giỏ Hàng */}
      <Link
        to="/cart"
        className={`bottom-nav-item ${isActive('/cart') ? 'active' : ''}`}
      >
        <div className="bottom-cart-wrapper">
          <ShoppingCart size={20} />
          {totalItems > 0 && <span className="bottom-cart-badge">{totalItems}</span>}
        </div>
        <span>Giỏ hàng</span>
      </Link>

      {/* 5. Tài Khoản */}
      <Link
        to={isAuthenticated ? '/login' : '/login'}
        className={`bottom-nav-item ${isActive('/login') ? 'active' : ''}`}
      >
        <User size={20} />
        <span>{isAuthenticated ? 'Tài khoản' : 'Đăng nhập'}</span>
      </Link>
    </nav>
  );
};

export default MobileBottomNav;
