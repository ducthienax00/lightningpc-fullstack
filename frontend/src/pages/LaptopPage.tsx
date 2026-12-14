import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, RotateCcw, Search, Laptop, Sparkles } from 'lucide-react';
import productService from '../services/productService';
import ProductCard from '../components/product/ProductCard';
import { PRICE_RANGES, SORT_OPTIONS } from '../lib/constants';
import { Product } from '../types';

const LaptopPage: React.FC = () => {
  // === 1. STATE QUẢN LÝ DỮ LIỆU ===
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';
  const initialBrand = searchParams.get('brand') || 'All';

  const [laptops, setLaptops] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>(initialSearch);
  const [selectedBrand, setSelectedBrand] = useState<string>(initialBrand);
  const [selectedPriceRange, setSelectedPriceRange] = useState<number>(0);
  const [sortBy, setSortBy] = useState<string>('default');

  // Danh sách các thương hiệu Laptop
  const brands = ['All', 'Apple', 'ASUS', 'Acer', 'MSI', 'Lenovo', 'Dell', 'Gigabyte'];

  // === 2. GỌI API (EFFECTS) ===
  useEffect(() => {
    const fetchLaptops = async () => {
      try {
        setLoading(true);
        const priceFilter = PRICE_RANGES[selectedPriceRange];
        const params = {
          search: searchTerm || undefined,
          brand: selectedBrand !== 'All' ? selectedBrand : undefined,
          minPrice: (priceFilter && priceFilter.min !== null) ? priceFilter.min : undefined,
          maxPrice: (priceFilter && priceFilter.max !== null) ? priceFilter.max : undefined,
          sort: sortBy !== 'default' ? sortBy : undefined
        };

        const res = await productService.getLaptops(params);
        setLaptops(res?.data || []);
      } catch (err) {
        console.error('Lỗi khi tải danh sách Laptop:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchLaptops();
  }, [searchTerm, selectedBrand, selectedPriceRange, sortBy]);

  // Cập nhật searchTerm và selectedBrand khi URL thay đổi
  useEffect(() => {
    const q = searchParams.get('search');
    setSearchTerm(q !== null ? q : '');

    const b = searchParams.get('brand');
    setSelectedBrand(b !== null ? b : 'All');
  }, [searchParams]);

  // === 3. HÀM XỬ LÝ LOGIC (HANDLERS) ===
  const handleResetFilter = () => {
    setSearchTerm('');
    setSelectedBrand('All');
    setSelectedPriceRange(0);
    setSortBy('default');
    setSearchParams({});
  };

  // === 4. RENDER GIAO DIỆN (TSX) ===
  return (
    <div className="category-page">
      <div className="container">
        {/* Page Banner Header */}
        <div className="page-header-banner">
          <div className="header-badge">
            <Laptop size={18} className="text-accent" />
            <span>LAPTOP CHÍNH HÃNG</span>
          </div>
          <h1>LAPTOP GAMING & ĐỒ HỌA CAO CẤP</h1>
          <p>
            Tổng hợp 30 mẫu Laptop Gaming đỉnh cao từ ASUS ROG, TUF, Acer Nitro, MSI, Legion trang bị GPU RTX thế hệ mới nhất.
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="filter-toolbar">
          {/* Search box */}
          <div className="toolbar-search">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              placeholder="Tìm theo tên máy, chip i7/i9 hoặc card RTX..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Brand select */}
          <div className="filter-group">
            <span className="filter-label">Hãng:</span>
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="filter-select"
            >
              {brands.map((b) => (
                <option key={b} value={b}>
                  {b === 'All' ? 'Tất cả thương hiệu' : b}
                </option>
              ))}
            </select>
          </div>

          {/* Price Range select */}
          <div className="filter-group">
            <span className="filter-label">Mức giá:</span>
            <select
              value={selectedPriceRange}
              onChange={(e) => setSelectedPriceRange(Number(e.target.value))}
              className="filter-select"
            >
              {PRICE_RANGES.map((range, idx) => (
                <option key={range.label} value={idx}>
                  {range.label}
                </option>
              ))}
            </select>
          </div>

          {/* Sort select */}
          <div className="filter-group">
            <span className="filter-label">Sắp xếp:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="filter-select"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Reset Filters */}
          <button
            onClick={handleResetFilter}
            className="btn btn-reset"
            title="Đặt lại bộ lọc"
          >
            <RotateCcw size={16} />
            <span>Làm mới</span>
          </button>
        </div>

        {/* Results Count Bar */}
        <div className="results-count-bar">
          <span>Tìm thấy <strong>{laptops.length}</strong> mẫu Laptop phù hợp</span>
        </div>

        {/* Product Grid / Loading / Empty */}
        {loading ? (
          <div className="loading-spinner">Đang nạp danh sách Laptop...</div>
        ) : laptops.length === 0 ? (
          <div className="empty-results-box coming-soon-box">
            <Sparkles size={52} className="text-accent" />
            <h3>
              {selectedBrand === 'Apple'
                ? 'Sản phẩm Apple MacBook chính hãng sẽ sớm có mặt trên gian hàng!'
                : 'Không tìm thấy mẫu Laptop nào phù hợp!'}
            </h3>
            <p>
              {selectedBrand === 'Apple'
                ? 'Lightning PC đang chuẩn bị nhập khẩu chính hãng các dòng MacBook Air, MacBook Pro M3/M4 Series. Quý khách vui lòng liên hệ Hotline để được tư vấn và đặt trước với ưu đãi tốt nhất!'
                : 'Hãy thử thay đổi từ khóa tìm kiếm hoặc bấm nút làm mới bộ lọc phía trên.'}
            </p>
            <button onClick={handleResetFilter} className="btn btn-primary">
              {selectedBrand === 'Apple' ? 'Xem Tất Cả Laptop Sẵn Hàng' : 'Xóa bộ lọc'}
            </button>
          </div>
        ) : (
          <div className="product-grid">
            {laptops.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default LaptopPage;
