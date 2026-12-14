import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Grid, Wrench, ShoppingCart, User, Settings } from 'lucide-react';
import { useMobileMenu } from '../../context/MobileMenuContext';
import { useCart } from '../../hooks/useCart';
import { useAuth } from '../../hooks/useAuth';

const MobileBottomNav: React.FC = () => {
  const { toggleMenu, isOpen } = useMobileMenu();
  const { totalItems } = useCart();
  const { isAuthenticated, isAdmin } = useAuth();
  const location = useLocation();

  if (location.pathname.startsWith('/admin')) {
    return null;
  }

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="mobile-bottom-nav" aria-label="Thanh điều hướng di động">
      <Link to="/" className={`bottom-nav-item ${isActive('/') ? 'active' : ''}`}>
        <Home size={20} />
        <span>Trang chủ</span>
      </Link>

      <button
        type="button"
        onClick={toggleMenu}
        className={`bottom-nav-item ${isOpen ? 'active' : ''}`}
      >
        <Grid size={20} />
        <span>Danh mục</span>
      </button>

      <Link
        to="/builder"
        className={`bottom-nav-item builder-highlight ${isActive('/builder') ? 'active' : ''}`}
      >
        <div className="builder-highlight-circle">
          <Wrench size={20} />
        </div>
        <span>Build PC</span>
      </Link>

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

      {isAuthenticated && isAdmin ? (
        <Link
          to="/admin"
          className={`bottom-nav-item ${isActive('/admin') ? 'active' : ''}`}
        >
          <Settings size={20} />
          <span>Quản trị</span>
        </Link>
      ) : isAuthenticated ? (
        <button
          type="button"
          onClick={toggleMenu}
          className="bottom-nav-item"
        >
          <User size={20} />
          <span>Tài khoản</span>
        </button>
      ) : (
        <Link
          to="/login"
          className={`bottom-nav-item ${isActive('/login') ? 'active' : ''}`}
        >
          <User size={20} />
          <span>Đăng nhập</span>
        </Link>
      )}
    </nav>
  );
};

export default MobileBottomNav;
