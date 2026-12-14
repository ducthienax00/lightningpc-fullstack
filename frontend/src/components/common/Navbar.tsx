import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  ChevronDown,
  Monitor,
  Laptop,
  Cpu,
  Layers,
  HardDrive,
  Keyboard,
  Sparkles,
  Zap,
  Flame,
  Brain,
  Headphones,
  Printer,
  Wifi,
  FileCode,
  Apple,
  Tv
} from 'lucide-react';
import MegaMenuDropdown from './MegaMenu';

const VERTICAL_CATEGORIES = [
  { id: 'pc-gaming', label: 'PC GAMING', link: '/pc?search=gaming', icon: Monitor },
  { id: 'pc-do-hoa', label: 'PC ĐỒ HOẠ - LÀM VIỆC', link: '/pc?search=đồ+họa', icon: Layers },
  { id: 'laptop', label: 'LAPTOP', link: '/laptop', icon: Laptop },
  { id: 'apple', label: 'APPLE', link: '/laptop?brand=Apple', icon: Apple },
  { id: 'pc-van-phong', label: 'PC VĂN PHÒNG', link: '/pc?search=văn+phòng', icon: Monitor },
  { id: 'pc-ai', label: 'PC AI - TRÍ TUỆ NHÂN TẠO', link: '/pc?search=AI', icon: Brain },
  { id: 'linh-kien', label: 'LINH KIỆN MÁY TÍNH', link: '/components', icon: Cpu },
  { id: 'vga', label: 'CARD MÀN HÌNH (VGA)', link: '/components?type=vga', icon: Tv },
  { id: 'man-hinh', label: 'MÀN HÌNH MÁY TÍNH', link: '/components?type=monitor', icon: Monitor },
  { id: 'luu-tru', label: 'THIẾT BỊ LƯU TRỮ', link: '/components?type=storage', icon: HardDrive },
  { id: 'gear', label: 'PHÍM CHUỘT, GHẾ, GEAR', link: '/components?type=gear', icon: Keyboard },
  { id: 'mang', label: 'THIẾT BỊ MẠNG', link: '/components?type=network', icon: Wifi },
  { id: 'software', label: 'PHẦN MỀM BẢN QUYỀN', link: '/components?type=software', icon: FileCode }
];

const HORIZONTAL_NAV_ITEMS = [
  { key: 'pc', label: 'PC', path: '/pc', hasMega: true },
  { key: 'laptop', label: 'Laptop', path: '/laptop', hasMega: true },
  { key: 'mini-pc', label: 'Mini PC', path: '/pc?search=mini', hasMega: false },
  { key: 'pc-ai', label: 'PC AI', path: '/pc?search=AI', hasMega: false },
  { key: 'components', label: 'Linh kiện PC', path: '/components', hasMega: true },
  { key: 'monitor', label: 'Màn hình', path: '/components?type=monitor', hasMega: true },
  { key: 'gear', label: 'Gear & Phụ kiện', path: '/components?type=gear', hasMega: true }
];

const Navbar: React.FC = () => {
  // === 1. STATE QUẢN LÝ MENU ===
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);
  const location = useLocation();

  // Kiểm tra chính xác item nào đang active, không bị gạch chân trùng lặp
  const isNavActive = (key: string) => {
    const pathname = location.pathname;
    const search = location.search;

    switch (key) {
      case 'pc':
        return pathname === '/pc' && !search.includes('mini') && !search.includes('AI');
      case 'laptop':
        return pathname === '/laptop';
      case 'mini-pc':
        return pathname === '/pc' && search.includes('mini');
      case 'pc-ai':
        return pathname === '/pc' && search.includes('AI');
      case 'components':
        return (
          pathname === '/components' &&
          !search.includes('type=monitor') &&
          !search.includes('type=gear')
        );
      case 'monitor':
        return (
          (pathname === '/components' && search.includes('type=monitor')) ||
          pathname === '/monitor'
        );
      case 'gear':
        return (
          (pathname === '/components' && search.includes('type=gear')) ||
          pathname === '/gear'
        );
      default:
        return false;
    }
  };

  // === 3. HÀM XỬ LÝ (HANDLERS) ===
  const handleNavHover = (key: string, hasMega: boolean) => {
    if (hasMega) {
      setActiveMegaMenu(key);
    } else {
      setActiveMegaMenu(null);
    }
  };

  const closeMenus = () => {
    setActiveMegaMenu(null);
  };

  // === 4. RENDER GIAO DIỆN (TSX) ===
  return (
    <nav className="site-navbar" onMouseLeave={closeMenus}>
      <div className="container navbar-container">
        {/* 1. NÚT "DANH MỤC SẢN PHẨM" CỐ ĐỊNH BÊN TRÁI */}
        <div
          className="category-btn-wrapper"
          onMouseEnter={() => setIsSidebarOpen(true)}
          onMouseLeave={() => setIsSidebarOpen(false)}
        >
          <button
            type="button"
            className="btn-all-categories"
            onClick={() => setIsSidebarOpen((prev) => !prev)}
          >
            <Menu size={20} />
            <span>DANH MỤC SẢN PHẨM</span>
          </button>

          {/* SIDEBAR DANH MỤC DỌC (ẢNH 1) */}
          {isSidebarOpen && (
            <div className="vertical-categories-menu">
              <ul className="vert-cat-list">
                {VERTICAL_CATEGORIES.map((cat) => {
                  const IconComp = cat.icon;
                  return (
                    <li key={cat.id} className="vert-cat-item">
                      <Link
                        to={cat.link}
                        onClick={() => setIsSidebarOpen(false)}
                        className="vert-cat-link"
                      >
                        <IconComp size={18} className="vert-cat-icon" />
                        <span className="vert-cat-label">{cat.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>

        {/* 2. THANH MENU ĐIỀU HƯỚNG NGANG CHUẨN NGUYỄN CÔNG PC */}
        <ul className="horizontal-nav-list">
          {HORIZONTAL_NAV_ITEMS.map((item) => {
            const active = isNavActive(item.key);
            return (
              <li
                key={item.key}
                className={`horizontal-nav-item ${activeMegaMenu === item.key ? 'active-hover' : ''}`}
                onMouseEnter={() => handleNavHover(item.key, item.hasMega)}
              >
                <Link
                  to={item.path}
                  className={`horiz-nav-link ${active ? 'active-link' : ''}`}
                >
                  <span>{item.label}</span>
                  {item.hasMega && <ChevronDown size={14} className="dropdown-arrow" />}
                </Link>
              </li>
            );
          })}

          {/* Nút Build PC đặc biệt rực sáng */}
          <li className="horizontal-nav-item">
            <Link
              to="/builder"
              className={`horiz-nav-link highlight-builder-nav ${
                location.pathname === '/builder' ? 'active-link' : ''
              }`}
            >
              <Zap size={15} />
              <span>⚡ Xây Dựng PC</span>
            </Link>
          </li>
        </ul>
      </div>

      {/* 3. DROPDOWN MEGA MENU ĐA CỘT BUNG RA KHI HOVER */}
      {activeMegaMenu && (
        <MegaMenuDropdown categoryKey={activeMegaMenu} onClose={closeMenus} />
      )}
    </nav>
  );
};

export default Navbar;
