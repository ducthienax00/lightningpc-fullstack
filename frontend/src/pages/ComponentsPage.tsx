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
  Search,
  ShoppingCart,
  Wrench,
  Sparkles,
  Headphones,
  Wifi,
  FileCode,
  RotateCcw
} from 'lucide-react';
import builderService from '../services/builderService';
import { formatVND } from '../lib/formatters';
import { ComponentItem } from '../types';
import { useCart } from '../hooks/useCart';
import { useBuilder } from '../hooks/useBuilder';

interface ComponentCategoryDef {
  key: string;
  label: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

const CATEGORIES: ComponentCategoryDef[] = [
  { key: 'all', label: 'Tất Cả Linh Kiện', icon: Sparkles },
  { key: 'vga', label: 'Card Màn Hình (VGA)', icon: Tv },
  { key: 'monitor', label: 'Màn Hình Máy Tính', icon: Monitor },
  { key: 'gear', label: 'Chuột & Bàn Phím', icon: Keyboard },
  { key: 'accessories', label: 'Tai Nghe & Âm Thanh', icon: Headphones },
  { key: 'cpu', label: 'Bộ Vi Xử Lý (CPU)', icon: Cpu },
  { key: 'mainboard', label: 'Bo Mạch Chủ (Main)', icon: Layers },
  { key: 'ram', label: 'Bộ Nhớ Trong (RAM)', icon: HardDrive },
  { key: 'case', label: 'Vỏ Case Máy Tính', icon: Box },
  { key: 'cooler', label: 'Tản Nhiệt (Cooler)', icon: Fan },
  { key: 'storage', label: 'Ổ Cứng (SSD / HDD)', icon: HardDrive },
  { key: 'psu', label: 'Nguồn Máy Tính (PSU)', icon: Zap },
  { key: 'network', label: 'Thiết Bị Mạng', icon: Wifi },
  { key: 'software', label: 'Phần Mềm Bản Quyền', icon: FileCode }
];

type ComponentWithMeta = ComponentItem & { type?: string };

const ComponentsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { addToCart, setIsCartOpen } = useCart();
  const { selectComponent } = useBuilder();

  const activeType = searchParams.get('type') || 'all';
  const initialSearch = searchParams.get('search') || '';
  const initialBrand = searchParams.get('brand') || 'all';

  const [components, setComponents] = useState<ComponentWithMeta[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>(initialSearch);
  const [selectedBrand, setSelectedBrand] = useState<string>(initialBrand);
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc'>('default');

  useEffect(() => {
    const s = searchParams.get('search');
    setSearchQuery(s !== null ? s : '');

    const b = searchParams.get('brand');
    setSelectedBrand(b !== null ? b : 'all');
  }, [searchParams]);

  useEffect(() => {
    const fetchComponents = async () => {
      try {
        setLoading(true);
        if (activeType === 'all') {
          const res = await builderService.getAllComponents();
          if (res?.data && typeof res.data === 'object') {
            let combined: ComponentWithMeta[] = [];
            if (Array.isArray(res.data)) {
              combined = res.data;
            } else {
              Object.entries(res.data as Record<string, unknown>).forEach(([groupKey, arr]) => {
                if (Array.isArray(arr)) {
                  arr.forEach((item: ComponentWithMeta) => {
                    combined.push({ ...item, type: item.type || groupKey });
                  });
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

  const availableBrands = useMemo(() => {
    const brandsSet = new Set<string>();
    components.forEach((item) => {
      if (item.brand) brandsSet.add(item.brand);
    });
    return Array.from(brandsSet).sort();
  }, [components]);

  const filteredComponents = useMemo(() => {
    let result = [...components];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          (c.brand && c.brand.toLowerCase().includes(q))
      );
    }

    if (selectedBrand !== 'all') {
      result = result.filter(
        (c) => c.brand && c.brand.toLowerCase() === selectedBrand.toLowerCase()
      );
    }

    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [components, searchQuery, selectedBrand, sortBy]);

  const handleSelectCategory = (typeKey: string) => {
    setSelectedBrand('all');
    setSearchQuery('');
    if (typeKey === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ type: typeKey });
    }
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedBrand('all');
    setSortBy('default');
    if (activeType === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ type: activeType });
    }
  };

  const handleAddToCart = (item: ComponentWithMeta, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      id: item.id || item._id || item.name,
      name: item.name,
      price: item.price,
      image: item.image,
      category: item.type || activeType,
      brand: item.brand
    });
    setIsCartOpen(true);
  };

  const handleAddToBuilder = (item: ComponentWithMeta, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const slotKey = item.type || (activeType !== 'all' ? activeType : 'cpu');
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
              <ActiveIcon size={16} />
              <span>KHO LINH KIỆN &amp; MÀN HÌNH CHÍNH HÃNG</span>
            </span>
            <h1>{activeCategoryDef.label.toUpperCase()}</h1>
            <p>
              Hơn 240+ mã linh kiện tuyển chọn từ ASUS, GIGABYTE, MSI, Intel, AMD, Corsair, Samsung, AOC.
              Bảo hành 36 tháng 1 đổi 1 tận tâm!
            </p>
          </div>
          <div className="components-header-right">
            <Link to="/builder" className="btn-builder-shortcut-card">
              <Wrench size={22} className="text-accent" />
              <div>
                <strong>Tự Xây Dựng Cấu Hình PC</strong>
                <span>Kiểm tra tương thích 11 linh kiện</span>
              </div>
            </Link>
          </div>
        </div>

        {/* 2. Category Tabs */}
        <div className="category-tabs-scroll" role="tablist" aria-label="Nhóm linh kiện">
          {CATEGORIES.map((cat) => {
            const IconC = cat.icon;
            const isActive = activeType === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectCategory(cat.key)}
                className={`cat-tab-btn ${isActive ? 'active' : ''}`}
              >
                <IconC size={16} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* 3. Search & Filter Toolbar */}
        <div className="components-toolbar">
          <div className="toolbar-search">
            <label htmlFor="comp-search-input" className="sr-only">
              Tìm kiếm linh kiện
            </label>
            <Search size={18} className="search-icon" />
            <input
              id="comp-search-input"
              type="search"
              placeholder={`Tìm ${activeCategoryDef.label.toLowerCase()} theo tên, mã chip, card...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="toolbar-filters">
            {availableBrands.length > 0 && (
              <div className="filter-select-wrapper">
                <label htmlFor="comp-brand-select" className="filter-label">
                  Hãng:
                </label>
                <select
                  id="comp-brand-select"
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

            <div className="filter-select-wrapper">
              <label htmlFor="comp-sort-select" className="filter-label">
                Sắp xếp:
              </label>
              <select
                id="comp-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'default' | 'price-asc' | 'price-desc')}
                className="filter-select"
              >
                <option value="default">Mặc định</option>
                <option value="price-asc">Giá tăng dần</option>
                <option value="price-desc">Giá giảm dần</option>
              </select>
            </div>

            <button
              type="button"
              onClick={handleResetFilters}
              className="btn-reset-filter"
              title="Đặt lại bộ lọc"
            >
              <RotateCcw size={15} />
              <span>Làm mới</span>
            </button>
          </div>
        </div>

        {/* 4. Components Grid */}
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
              <Sparkles size={48} className="text-accent" />
              <h3>
                {activeType === 'network' || activeType === 'software'
                  ? `Sản phẩm ${activeCategoryDef.label} sẽ sớm có mặt trên gian hàng!`
                  : searchQuery
                  ? `Không tìm thấy sản phẩm "${searchQuery}"!`
                  : selectedBrand !== 'all'
                  ? `Sản phẩm thương hiệu ${selectedBrand} sẽ sớm có mặt trên gian hàng!`
                  : `Sản phẩm ${activeCategoryDef.label} sẽ sớm có mặt trên gian hàng!`}
              </h3>
              <p>
                Quý khách vui lòng thử từ khóa khác hoặc liên hệ Hotline <strong>1900 8888</strong> để được tư vấn và đặt trước với ưu đãi tốt nhất!
              </p>
              <button
                type="button"
                onClick={() => {
                  handleResetFilters();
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
                const itemType = item.type || activeType;
                return (
                  <div key={item.id || item._id} className="component-card">
                    <div className="comp-card-thumb">
                      <img src={item.image} alt={item.name} loading="lazy" />
                      <span className="comp-brand-badge">{item.brand}</span>
                    </div>

                    <div className="comp-card-body">
                      <span className="comp-type-tag">{itemType.toUpperCase()}</span>
                      <h4 className="comp-card-name" title={item.name}>
                        {item.name}
                      </h4>

                      <div className="comp-card-pricing">
                        <span className="comp-price">{formatVND(item.price)}</span>
                      </div>

                      <div className="comp-card-actions">
                        <button
                          type="button"
                          onClick={(e) => handleAddToCart(item, e)}
                          className="btn-comp-cart"
                          title="Mua lẻ — Thêm vào giỏ hàng"
                        >
                          <ShoppingCart size={14} />
                          <span>Thêm Giỏ</span>
                        </button>
                        <button
                          type="button"
                          onClick={(e) => handleAddToBuilder(item, e)}
                          className="btn-comp-build"
                          title="Đưa vào cấu hình PC Builder"
                        >
                          <Wrench size={14} />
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
