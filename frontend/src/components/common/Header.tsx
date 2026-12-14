import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  ShoppingCart,
  Wrench,
  ShieldCheck,
  PhoneCall,
  User,
  LogOut,
  Settings,
  Sun,
  Moon,
  MapPin,
  Menu,
  Zap
} from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../hooks/useTheme';
import { useMobileMenu } from '../../context/MobileMenuContext';

const Header: React.FC = () => {
  const [keyword, setKeyword] = useState<string>('');
  const { totalItems } = useCart();
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { toggleMenu } = useMobileMenu();
  const navigate = useNavigate();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (keyword.trim()) {
      navigate(`/pc?search=${encodeURIComponent(keyword.trim())}`);
    }
  };

  return (
    <header className="site-header">
      {/* 1. TOP UTILITY BAR */}
      <div className="header-topbar">
        <div className="container header-topbar-inner">
          <div className="topbar-left">
            <div className="topbar-item">
              <ShieldCheck size={14} className="text-accent" />
              <span>Hàng chính hãng 100% — Bảo hành 36 tháng</span>
            </div>
            <div className="topbar-item location-item">
              <MapPin size={14} className="text-accent" />
              <span>
                Showroom: <strong>Hà Nội &amp; TP.HCM</strong>
              </span>
            </div>
          </div>

          <div className="topbar-right">
            <div className="topbar-item">
              <PhoneCall size={14} className="text-accent" />
              <span>
                Hotline: <strong>1900 8888</strong>
              </span>
            </div>

            <span className="topbar-separator" aria-hidden="true">|</span>

            <button
              type="button"
              onClick={toggleTheme}
              className="theme-toggle-btn"
              aria-label={theme === 'dark' ? 'Chuyển sang giao diện Sáng' : 'Chuyển sang giao diện Tối'}
              title={theme === 'dark' ? 'Chuyển sang Chế độ Sáng (Light Mode)' : 'Chuyển sang Chế độ Tối (Dark Mode)'}
            >
              {theme === 'dark' ? (
                <>
                  <Sun size={14} className="text-warning" />
                  <span>Giao diện Sáng</span>
                </>
              ) : (
                <>
                  <Moon size={14} className="text-accent" />
                  <span>Giao diện Tối</span>
                </>
              )}
            </button>

            <span className="topbar-separator" aria-hidden="true">|</span>

            {isAuthenticated ? (
              <div className="topbar-user-group">
                <div className="user-profile-badge">
                  <User size={14} className="text-accent" />
                  <span className="user-name">
                    {user?.name?.replace(/\s*\([^)]*admin[^)]*\)/gi, '').trim() || user?.name}
                  </span>
                  {isAdmin && <span className="badge-admin-tag">ADMIN</span>}
                </div>

                {isAdmin && (
                  <Link to="/admin" className="topbar-admin-link" title="Mở trang Quản trị Hệ thống">
                    <Settings size={13} />
                    <span>Quản Trị</span>
                  </Link>
                )}

                <button
                  type="button"
                  onClick={logout}
                  className="topbar-logout-btn"
                  title="Đăng xuất tài khoản"
                >
                  <LogOut size={13} />
                  <span>Đăng xuất</span>
                </button>
              </div>
            ) : (
              <Link to="/login" className="topbar-login-link">
                <User size={14} />
                <span>Đăng nhập / Đăng ký</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* 2. MAIN HEADER */}
      <div className="header-main">
        <div className="container header-main-inner">
          <div className="header-left-group">
            <button
              type="button"
              className="btn-mobile-hamburger"
              onClick={toggleMenu}
              aria-label="Mở menu danh mục"
            >
              <Menu size={22} />
            </button>

            <Link to="/" className="site-logo" aria-label="Trang chủ Lightning PC">
              <span className="logo-badge" aria-hidden="true">
                <Zap size={22} strokeWidth={2.5} />
              </span>
              <div className="logo-text">
                <span className="logo-title">Lightning PC</span>
                <span className="logo-subtitle">GAMING &amp; WORKSTATION</span>
              </div>
            </Link>
          </div>

          {/* Search Box */}
          <form className="header-search-form" onSubmit={handleSearchSubmit} role="search">
            <label htmlFor="header-search-input" className="sr-only">
              Tìm kiếm sản phẩm PC, Laptop hoặc linh kiện
            </label>
            <input
              id="header-search-input"
              type="search"
              placeholder="Tìm PC Gaming, Laptop RTX 40, CPU, VGA, Màn hình..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="header-search-input"
            />
            <button
              type="submit"
              className="header-search-btn"
              aria-label="Tìm kiếm"
              title="Tìm kiếm"
            >
              <Search size={18} />
            </button>
          </form>

          {/* Action buttons */}
          <div className="header-actions">
            <Link to="/builder" className="header-action-btn builder-shortcut">
              <Wrench size={20} className="action-icon text-accent" />
              <div className="action-text-group">
                <span className="action-label">Xây dựng</span>
                <span className="action-value highlight">Cấu hình PC</span>
              </div>
            </Link>

            <Link to="/cart" className="header-action-btn cart-btn" title="Xem giỏ hàng">
              <div className="cart-icon-wrapper">
                <ShoppingCart size={20} />
                {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
              </div>
              <div className="action-text-group">
                <span className="action-label">Giỏ hàng</span>
                <span className="action-value">
                  {totalItems > 0 ? `${totalItems} sản phẩm` : 'Trống'}
                </span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
