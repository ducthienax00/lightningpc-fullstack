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
  Newspaper,
  Flame,
  Menu
} from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../hooks/useTheme';
import { useMobileMenu } from '../../context/MobileMenuContext';

const Header: React.FC = () => {
  // === 1. STATE QUẢN LÝ DỮ LIỆU ===
  const [keyword, setKeyword] = useState<string>('');
  const { totalItems, setIsCartOpen } = useCart();
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { toggleMenu } = useMobileMenu();
  const navigate = useNavigate();

  // === 3. HÀM XỬ LÝ LOGIC (HANDLERS) ===
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (keyword.trim()) {
      navigate(`/pc?search=${encodeURIComponent(keyword.trim())}`);
    }
  };

  // === 4. RENDER GIAO DIỆN (TSX) ===
  return (
    <header className="site-header">
      {/* 1. TOP UTILITY BAR (Showroom, Hotline, Tin tức, Dark/Light Mode, Auth) */}
      <div className="header-topbar">
        <div className="container header-topbar-inner">
          <div className="topbar-left">
            <div className="topbar-item">
              <ShieldCheck size={14} className="text-accent" />
              <span>Hàng chính hãng 100% - Bảo hành 36 tháng</span>
            </div>
            <div className="topbar-item location-item">
              <MapPin size={14} className="text-accent" />
              <span>Showroom: <strong>Hà Nội & TP.HCM</strong></span>
            </div>
          </div>

          <div className="topbar-right">
            <div className="topbar-item">
              <PhoneCall size={14} className="text-accent" />
              <span>Hotline: <strong>1900 8888</strong></span>
            </div>

            <span className="topbar-separator">|</span>

            {/* Nút chuyển đổi Dark / Light Mode */}
            <button
              onClick={toggleTheme}
              className="theme-toggle-btn"
              title={theme === 'dark' ? 'Chuyển sang Chế độ Sáng (Light Mode)' : 'Chuyển sang Chế độ Tối (Dark Mode)'}
            >
              {theme === 'dark' ? (
                <>
                  <Sun size={15} className="text-warning" />
                  <span>Sáng</span>
                </>
              ) : (
                <>
                  <Moon size={15} className="text-accent" />
                  <span>Tối</span>
                </>
              )}
            </button>

            <span className="topbar-separator">|</span>

            {/* Auth Controls */}
            {isAuthenticated ? (
              <div className="topbar-user-group">
                <div className="user-profile-badge">
                  <User size={13} className="text-accent" />
                  <span className="user-name">
                    {user?.name?.replace(/\s*\([^)]*admin[^)]*\)/gi, '').trim() || user?.name}
                  </span>
                  {isAdmin && <span className="badge-admin-tag">ADMIN VIP</span>}
                </div>

                {isAdmin && (
                  <Link to="/admin" className="topbar-admin-link" title="Mở trang Quản trị Hệ thống">
                    <Settings size={13} />
                    <span>Quản Trị</span>
                  </Link>
                )}

                <button onClick={logout} className="topbar-logout-btn" title="Đăng xuất tài khoản">
                  <LogOut size={13} />
                  <span>Đăng xuất</span>
                </button>
              </div>
            ) : (
              <Link to="/login" className="topbar-login-link">
                <User size={14} />
                <span>Đăng Nhập / Đăng Ký</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* 2. MAIN HEADER (Logo, Thanh tìm kiếm trung tâm, Nút Xây Dựng PC, Giỏ hàng) */}
      <div className="header-main">
        <div className="container header-main-inner">
          <div className="header-left-group">
            {/* Nút Hamburger Menu trên Mobile / Tablet */}
            <button
              type="button"
              className="btn-mobile-hamburger"
              onClick={toggleMenu}
              aria-label="Mở menu danh mục"
            >
              <Menu size={24} />
            </button>

            {/* Logo Nguyễn Công PC style */}
            <Link to="/" className="site-logo">
              <span className="logo-badge">⚡</span>
              <div className="logo-text">
                <span className="logo-title">Lightning PC</span>
                <span className="logo-subtitle">GAMING & WORKSTATION</span>
              </div>
            </Link>
          </div>

          {/* Search Box Trung Tâm */}
          <form className="header-search-form" onSubmit={handleSearchSubmit}>
            <input
              type="text"
              placeholder="Bạn cần tìm PC, Laptop hay linh kiện gì hôm nay?..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="header-search-input"
            />
            <button type="submit" className="header-search-btn" title="Tìm kiếm">
              <Search size={18} />
            </button>
          </form>

          {/* Action buttons */}
          <div className="header-actions">
            {/* Nút nhanh sang PC Builder */}
            <Link to="/builder" className="header-action-btn builder-shortcut">
              <Wrench size={20} className="action-icon" />
              <div className="action-text-group">
                <span className="action-label">Xây dựng</span>
                <span className="action-value highlight">Cấu hình PC</span>
              </div>
            </Link>

            {/* Nút Giỏ hàng dẫn sang trang /cart */}
            <Link
              to="/cart"
              className="header-action-btn cart-btn"
              title="Xem giỏ hàng"
            >
              <div className="cart-icon-wrapper">
                <ShoppingCart size={21} />
                {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
              </div>
              <div className="action-text-group">
                <span className="action-label">Giỏ hàng</span>
                <span className="action-value">
                  {totalItems > 0 ? `${totalItems} món` : 'Trống'}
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
