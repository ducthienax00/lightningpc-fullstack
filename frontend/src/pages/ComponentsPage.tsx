import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import {
  Cpu,
  Layers,
  Tv,
  HardDrive,
  Monitor,
  Keyboard,
  Zap,
  Box,
  Fan,
  Server,
  Filter,
  Search,
  ShoppingCart,
  Wrench,
  Sparkles,
  ArrowUpDown,
  CheckCircle2,
  Headphones,
  Wifi,
  FileCode
} from 'lucide-react';
import builderService from '../services/builderService';
import { formatVND } from '../lib/formatters';
import { ComponentItem } from '../types';
import { useCart } from '../hooks/useCart';
import { useBuilder } from '../hooks/useBuilder';

interface ComponentCategoryDef {
  key: string;
  label: string;
  icon: React.ComponentType<{ size?: number; className?: string; style?: React.CSSProperties }>;
  color: string;
}

const CATEGORIES: ComponentCategoryDef[] = [
  { key: 'all', label: 'Tất Cả Linh Kiện', icon: Sparkles, color: '#00d2ff' },
  { key: 'vga', label: 'Card Màn Hình (VGA)', icon: Tv, color: '#ff3366' },
  { key: 'monitor', label: 'Màn Hình Máy Tính', icon: Monitor, color: '#00b4d8' },
  { key: 'gear', label: 'Chuột & Bàn Phím', icon: Keyboard, color: '#ec4899' },
  { key: 'accessories', label: 'Tai Nghe & Âm Thanh', icon: Headphones, color: '#f43f5e' },
  { key: 'cpu', label: 'Bộ Vi Xử Lý (CPU)', icon: Cpu, color: '#0084ff' },
  { key: 'mainboard', label: 'Bo Mạch Chủ (Main)', icon: Layers, color: '#9d4edd' },
  { key: 'ram', label: 'Bộ Nhớ Trong (RAM)', icon: HardDrive, color: '#ff6b35' },
  { key: 'case', label: 'Vỏ Case Máy Tính', icon: Box, color: '#10b981' },
  { key: 'cooler', label: 'Tản Nhiệt (Cooler)', icon: Fan, color: '#06b6d4' },
  { key: 'storage', label: 'Ổ Cứng (SSD / HDD)', icon: HardDrive, color: '#8b5cf6' },
  { key: 'psu', label: 'Nguồn Máy Tính (PSU)', icon: Zap, color: '#f59e0b' },
  { key: 'network', label: 'Thiết Bị Mạng', icon: Wifi, color: '#06b6d4' },
  { key: 'software', label: 'Phần Mềm Bản Quyền', icon: FileCode, color: '#8b5cf6' }
];

const ComponentsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { addToCart, setIsCartOpen } = useCart();
  const { selectComponent } = useBuilder();

  // Đọc category, search và brand từ URL query params
  const activeType = searchParams.get('type') || 'all';
  const initialSearch = searchParams.get('search') || '';
  const initialBrand = searchParams.get('brand') || 'all';

  const [components, setComponents] = useState<ComponentItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>(initialSearch);
  const [selectedBrand, setSelectedBrand] = useState<string>(initialBrand);
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc'>('default');

  // Đồng bộ với URL parameters khi người dùng click vào menu điều hướng
  useEffect(() => {
    const s = searchParams.get('search');
    setSearchQuery(s !== null ? s : '');

    const b = searchParams.get('brand');
    setSelectedBrand(b !== null ? b : 'all');
  }, [searchParams]);

  // Gọi API lấy linh kiện
  useEffect(() => {
    const fetchComponents = async () => {
      try {
        setLoading(true);
        if (activeType === 'all') {
          const res = await builderService.getAllComponents();
          if (res?.data && typeof res.data === 'object') {
            let combined: ComponentItem[] = [];
            if (Array.isArray(res.data)) {
              combined = res.data;
            } else {
              Object.values(res.data).forEach((arr: any) => {
                if (Array.isArray(arr)) {
                  combined = combined.concat(arr);
                }
              });
            }
            setComponents(combined);
          }
        } else {
          const res = await builderService.getComponentsByType(activeType);
          setComponents(res?.data || []);
        }
      } catch (err) {
        console.error('Lỗi khi tải linh kiện:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchComponents();
  }, [activeType]);

  // Danh sách hãng có sẵn trong nhóm hiện tại
  const availableBrands = useMemo(() => {
    const brandsSet = new Set<string>();
    components.forEach((item) => {
      if (item.brand) brandsSet.add(item.brand);
    });
    return Array.from(brandsSet).sort();
  }, [components]);

  // Lọc và sắp xếp linh kiện
  const filteredComponents = useMemo(() => {
    let result = [...components];

    // Lọc theo search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          (c.brand && c.brand.toLowerCase().includes(q))
      );
    }

    // Lọc theo hãng
    if (selectedBrand !== 'all') {
      result = result.filter(
        (c) => c.brand && c.brand.toLowerCase() === selectedBrand.toLowerCase()
      );
    }

    // Sắp xếp theo giá
    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [components, searchQuery, selectedBrand, sortBy]);

  // Handler chuyển tab category
  const handleSelectCategory = (typeKey: string) => {
    setSelectedBrand('all');
    setSearchQuery('');
    if (typeKey === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ type: typeKey });
    }
  };

  // Handler mua lẻ thêm vào giỏ hàng
  const handleAddToCart = (item: ComponentItem, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      id: item.id || (item as any)._id,
      name: item.name,
      price: item.price,
      image: item.image,
      category: (item as any).type || activeType,
      brand: item.brand
    });
    setIsCartOpen(true);
  };

  // Handler gửi linh kiện vào PC Builder
  const handleAddToBuilder = (item: ComponentItem, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const slotKey = (item as any).type || (activeType !== 'all' ? activeType : 'cpu');
    selectComponent(slotKey, item);
    navigate('/builder');
  };

  const activeCategoryDef = CATEGORIES.find((c) => c.key === activeType) || CATEGORIES[0];
  const ActiveIcon = activeCategoryDef.icon;

  return (
    <div className="components-page">
      <div className="container">
        {/* 1. Header Banner */}
        <div className="components-header-banner">
          <div className="components-header-left">
            <span className="badge-tech">
              <ActiveIcon size={16} /> KHO LINH KIỆN & MÀN HÌNH CHÍNH HÃNG
            </span>
            <h1>{activeCategoryDef.label.toUpperCase()}</h1>
            <p>
              Hơn 240+ mã linh kiện tuyển chọn từ ASUS, GIGABYTE, MSI, Intel, AMD, Corsair, Samsung, AOC.
              Bảo hành 36 tháng 1 đổi 1 tận tâm!
            </p>
          </div>
          <div className="components-header-right">
            <Link to="/builder" className="btn-builder-shortcut-card">
              <Wrench size={20} className="text-warning" />
              <div>
                <strong>Tự Xây Dựng Cấu Hình PC</strong>
                <span>Kiểm tra tương thích 11 linh kiện</span>
              </div>
            </Link>
          </div>
        </div>

        {/* 2. Thanh cuộn chọn nhóm Category linh kiện */}
        <div className="category-tabs-scroll">
          {CATEGORIES.map((cat) => {
            const IconC = cat.icon;
            const isActive = activeType === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => handleSelectCategory(cat.key)}
                className={`cat-tab-btn ${isActive ? 'active' : ''}`}
                style={{
                  borderColor: isActive ? cat.color : undefined
                }}
              >
                <IconC size={16} style={{ color: isActive ? cat.color : undefined }} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* 3. Thanh tìm kiếm và bộ lọc */}
        <div className="components-toolbar">
          <div className="toolbar-search">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              placeholder={`Tìm ${activeCategoryDef.label.toLowerCase()} theo tên, mã chip, card...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="toolbar-filters">
            {/* Filter Brand */}
            {availableBrands.length > 0 && (
              <div className="filter-select-wrapper">
                <span className="filter-label">Hãng:</span>
                <select
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="filter-select"
                >
                  <option value="all">Tất cả hãng</option>
                  {selectedBrand !== 'all' && !availableBrands.includes(selectedBrand) && (
                    <option value={selectedBrand}>{selectedBrand}</option>
                  )}
                  {availableBrands.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Sort Price */}
            <div className="filter-select-wrapper">
              <span className="filter-label">Sắp xếp:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="filter-select"
              >
                <option value="default">Mặc định</option>
                <option value="price-asc">Giá tăng dần</option>
                <option value="price-desc">Giá giảm dần</option>
              </select>
            </div>
          </div>
        </div>

        {/* 4. Grid hiển thị sản phẩm linh kiện */}
        <div className="components-content-area">
          <div className="results-count-bar">
            <span>
              Tìm thấy <strong>{filteredComponents.length}</strong> sản phẩm phù hợp
            </span>
          </div>

          {loading ? (
            <div className="loading-spinner">
              Đang tải danh sách {activeCategoryDef.label}...
            </div>
          ) : filteredComponents.length === 0 ? (
            <div className="empty-components-box coming-soon-box">
              <Sparkles size={52} className="text-accent" />
              <h3>
                {activeType === 'network' || activeType === 'software'
                  ? `Sản phẩm ${activeCategoryDef.label} sẽ sớm có mặt trên gian hàng!`
                  : searchQuery
                  ? `Sản phẩm "${searchQuery}" sẽ sớm có mặt trên gian hàng!`
                  : selectedBrand !== 'all'
                  ? `Sản phẩm thương hiệu ${selectedBrand} sẽ sớm có mặt trên gian hàng!`
                  : `Sản phẩm ${activeCategoryDef.label} sẽ sớm có mặt trên gian hàng!`}
              </h3>
              <p>
                Lightning PC đang chuẩn bị nhập khẩu và kiểm định chất lượng các dòng sản phẩm chính hãng mới nhất.
                Quý khách vui lòng liên hệ Hotline <strong>1900 8888</strong> để được tư vấn và đặt trước với ưu đãi tốt nhất!
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedBrand('all');
                  if (activeType === 'network' || activeType === 'software') {
                    handleSelectCategory('all');
                  }
                }}
                className="btn btn-primary"
              >
                Xem Tất Cả Linh Kiện Sẵn Hàng
              </button>
            </div>
          ) : (
            <div className="components-grid">
              {filteredComponents.map((item) => {
                const itemType = (item as any).type || activeType;
                return (
                  <div key={item.id || (item as any)._id} className="component-card">
                    {/* Ảnh linh kiện */}
                    <div className="comp-card-thumb">
                      <img src={item.image} alt={item.name} loading="lazy" />
                      <span className="comp-brand-badge">{item.brand}</span>
                    </div>

                    {/* Thông tin */}
                    <div className="comp-card-body">
                      <span className="comp-type-tag">
                        {itemType.toUpperCase()}
                      </span>
                      <h4 className="comp-card-name" title={item.name}>
                        {item.name}
                      </h4>

                      <div className="comp-card-pricing">
                        <span className="comp-price">{formatVND(item.price)}</span>
                      </div>

                      {/* Nút hành động kép */}
                      <div className="comp-card-actions">
                        <button
                          onClick={(e) => handleAddToCart(item, e)}
                          className="btn-comp-cart"
                          title="Mua lẻ - Thêm vào giỏ hàng"
                        >
                          <ShoppingCart size={15} />
                          <span>Thêm Giỏ</span>
                        </button>
                        <button
                          onClick={(e) => handleAddToBuilder(item, e)}
                          className="btn-comp-build"
                          title="Lắp vào dàn PC mơ ước"
                        >
                          <Wrench size={15} />
                          <span>Lắp Vào PC</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ComponentsPage;
