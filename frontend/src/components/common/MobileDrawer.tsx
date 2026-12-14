import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  X,
  Monitor,
  Laptop,
  Cpu,
  Tv,
  Layers,
  HardDrive,
  Keyboard,
  Zap,
  PhoneCall,
  User,
  Sun,
  Moon,
  ShieldCheck,
  Apple,
  Brain,
  Wrench,
  Settings,
  LogOut,
  ChevronRight
} from 'lucide-react';
import { useMobileMenu } from '../../context/MobileMenuContext';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../hooks/useTheme';

const MOBILE_CATEGORIES = [
  { label: 'PC Gaming & Đồ Họa', link: '/pc', icon: Monitor, tag: 'Hot' },
  { label: 'PC AI - Trí Tuệ Nhân Tạo', link: '/pc?search=AI', icon: Brain, tag: 'New' },
  { label: 'Laptop Gaming & Văn Phòng', link: '/laptop', icon: Laptop },
  { label: 'Sản Phẩm Apple (MacBook, iMac)', link: '/laptop?brand=Apple', icon: Apple },
  { label: 'CPU - Bộ Vi Xử Lý', link: '/components?type=cpu', icon: Cpu },
  { label: 'Mainboard - Bo Mạch Chủ', link: '/components?type=mainboard', icon: Layers },
  { label: 'RAM - Bộ Nhớ Trong', link: '/components?type=ram', icon: HardDrive },
  { label: 'VGA - Card Màn Hình', link: '/components?type=vga', icon: Tv, tag: 'Sale' },
  { label: 'Vỏ Case & Tản Nhiệt', link: '/components?type=case', icon: Layers },
  { label: 'Ổ Cứng SSD & Nguồn PSU', link: '/components?type=storage', icon: HardDrive },
  { label: 'Màn Hình Máy Tính', link: '/components?type=monitor', icon: Monitor },
  { label: 'Bàn Phím, Chuột, Tai Nghe & Gear', link: '/components?type=gear', icon: Keyboard }
];

const MobileDrawer: React.FC = () => {
  const { isOpen, closeMenu } = useMobileMenu();
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMenu();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, closeMenu]);

  if (!isOpen) return null;

  return (
    <div className="mobile-drawer-overlay" onClick={closeMenu} role="dialog" aria-modal="true" aria-label="Menu danh mục di động">
      <aside className="mobile-drawer-panel" onClick={(e) => e.stopPropagation()}>
        {/* 1. DRAWER HEADER */}
        <div className="mobile-drawer-header">
          <Link to="/" onClick={closeMenu} className="drawer-logo">
            <span className="drawer-logo-badge" aria-hidden="true">
              <Zap size={18} strokeWidth={2.5} />
            </span>
            <div>
              <strong className="drawer-logo-title">Lightning PC</strong>
              <span className="drawer-logo-sub">GAMING &amp; WORKSTATION</span>
            </div>
          </Link>
          <button type="button" onClick={closeMenu} className="btn-close-drawer" aria-label="Đóng menu">
            <X size={20} />
          </button>
        </div>

        {/* 2. SHORTCUT BUILD PC */}
        <div className="drawer-shortcut-box">
          <Link to="/builder" onClick={closeMenu} className="btn-drawer-builder">
            <span className="drawer-builder-left">
              <Wrench size={18} />
              <span>TỰ BUILD CẤU HÌNH PC</span>
            </span>
            <ChevronRight size={16} />
          </Link>
        </div>

        {/* 3. DANH SÁCH DANH MỤC SẢN PHẨM */}
        <div className="drawer-body">
          <h4 className="drawer-section-title">DANH MỤC SẢN PHẨM</h4>
          <ul className="drawer-nav-list">
            {MOBILE_CATEGORIES.map((cat, idx) => {
              const IconComp = cat.icon;
              return (
                <li key={idx}>
                  <Link to={cat.link} onClick={closeMenu} className="drawer-nav-item">
                    <div className="drawer-nav-left">
                      <IconComp size={18} className="drawer-nav-icon" />
                      <span>{cat.label}</span>
                    </div>
                    {cat.tag && <span className={`drawer-nav-tag ${cat.tag.toLowerCase()}`}>{cat.tag}</span>}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* 4. TÀI KHOẢN & TIỆN ÍCH */}
          <h4 className="drawer-section-title">TIỆN ÍCH &amp; TÀI KHOẢN</h4>
          <div className="drawer-quick-actions">
            <button type="button" onClick={toggleTheme} className="drawer-action-btn">
              {theme === 'dark' ? <Sun size={17} className="text-warning" /> : <Moon size={17} className="text-accent" />}
              <span>
                Giao diện đang bật: <strong>{theme === 'dark' ? 'Tối (Dark)' : 'Sáng (Light)'}</strong>
              </span>
            </button>

            {isAuthenticated ? (
              <>
                {isAdmin && (
                  <Link to="/admin" onClick={closeMenu} className="drawer-action-btn admin-highlight">
                    <Settings size={17} />
                    <span>Trang Quản Trị Hệ Thống</span>
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    closeMenu();
                  }}
                  className="drawer-action-btn logout-btn"
                >
                  <LogOut size={17} />
                  <span>Đăng xuất ({user?.name})</span>
                </button>
              </>
            ) : (
              <Link to="/login" onClick={closeMenu} className="drawer-action-btn login-btn">
                <User size={17} />
                <span>Đăng Nhập / Đăng Ký</span>
              </Link>
            )}
          </div>

          {/* 5. HOTLINE & CAM KẾT */}
          <div className="drawer-footer-info">
            <div className="drawer-hotline">
              <PhoneCall size={16} className="text-accent" />
              <span>
                Hotline miễn phí: <strong>1900 8888</strong>
              </span>
            </div>
            <div className="drawer-guarantee">
              <ShieldCheck size={16} className="text-accent" />
              <span>Chính hãng 100% — Bảo hành 36 tháng</span>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default MobileDrawer;
