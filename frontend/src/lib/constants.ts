// === CÁC HẰNG SỐ DÙNG CHUNG TOÀN ỨNG DỤNG (CONSTANTS) ===

export interface BuilderComponentConfig {
  key: string;
  label: string;
  required: boolean;
  icon: string;
}

// 1. Danh mục 11 nhóm linh kiện cho PC Builder
export const BUILDER_COMPONENTS: BuilderComponentConfig[] = [
  { key: 'cpu', label: '1. Bộ vi xử lý (CPU)', required: true, icon: 'Cpu' },
  { key: 'mainboard', label: '2. Bo mạch chủ (Mainboard)', required: true, icon: 'Layers' },
  { key: 'ram', label: '3. Bộ nhớ trong (RAM)', required: true, icon: 'Server' },
  { key: 'vga', label: '4. Card màn hình (VGA)', required: true, icon: 'Tv' },
  { key: 'storage', label: '5. Ổ cứng lưu trữ (SSD / HDD)', required: true, icon: 'HardDrive' },
  { key: 'psu', label: '6. Nguồn máy tính (PSU)', required: true, icon: 'Zap' },
  { key: 'case', label: '7. Vỏ máy tính (Case)', required: true, icon: 'Box' },
  { key: 'cooler', label: '8. Tản nhiệt CPU (Cooler)', required: false, icon: 'Fan' },
  { key: 'monitor', label: '9. Màn hình máy tính', required: false, icon: 'Monitor' },
  { key: 'gear', label: '10. Bàn phím & Chuột (Gear)', required: false, icon: 'Keyboard' },
  { key: 'accessories', label: '11. Tai nghe & Phụ kiện', required: false, icon: 'Headphones' }
];

// 2. Menu điều hướng chính trên thanh Navbar
export interface NavLinkItem {
  label: string;
  path: string;
  highlight?: boolean;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Trang Chủ', path: '/' },
  { label: 'PC Gaming & Đồ Họa', path: '/pc' },
  { label: 'Laptop Gaming & Văn Phòng', path: '/laptop' },
  { label: '⚡ Xây Dựng Cấu Hình PC', path: '/builder', highlight: true }
];

// 3. Tùy chọn sắp xếp giá
export interface SortOption {
  value: string;
  label: string;
}

export const SORT_OPTIONS: SortOption[] = [
  { value: 'default', label: 'Mặc định' },
  { value: 'price_asc', label: 'Giá tăng dần (Thấp -> Cao)' },
  { value: 'price_desc', label: 'Giá giảm dần (Cao -> Thấp)' }
];

// 4. Các khoảng giá lọc nhanh
export interface PriceRange {
  label: string;
  min: number | null;
  max: number | null;
}

export const PRICE_RANGES: PriceRange[] = [
  { label: 'Tất cả mức giá', min: null, max: null },
  { label: 'Dưới 10 triệu', min: 0, max: 10000000 },
  { label: 'Từ 10 - 20 triệu', min: 10000000, max: 20000000 },
  { label: 'Từ 20 - 35 triệu', min: 20000000, max: 35000000 },
  { label: 'Trên 35 triệu', min: 35000000, max: null }
];
