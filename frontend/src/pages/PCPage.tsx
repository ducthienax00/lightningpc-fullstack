import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, RotateCcw, Search, Cpu, Sparkles } from 'lucide-react';
import productService from '../services/productService';
import ProductCard from '../components/product/ProductCard';
import { PRICE_RANGES, SORT_OPTIONS } from '../lib/constants';
import { Product } from '../types';

const PCPage: React.FC = () => {
  // === 1. STATE QUẢN LÝ DỮ LIỆU ===
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';
  const initialBrand = searchParams.get('brand') || 'All';

  const [pcs, setPcs] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>(initialSearch);
  const [selectedBrand, setSelectedBrand] = useState<string>(initialBrand);
  const [selectedPriceRange, setSelectedPriceRange] = useState<number>(0); // Index trong PRICE_RANGES
  const [sortBy, setSortBy] = useState<string>('default');

  // Danh sách các hãng máy PC
  const brands = ['All', 'LightningPC', 'ASUS ROG', 'MSI', 'GIGABYTE'];

  // === 2. GỌI API (EFFECTS) ===
  useEffect(() => {
    const fetchPcs = async () => {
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

        const res = await productService.getPcs(params);
        setPcs(res?.data || []);
      } catch (err) {
        console.error('Lỗi khi tải danh sách PC:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPcs();
  }, [searchTerm, selectedBrand, selectedPriceRange, sortBy]);

  // Cập nhật searchTerm và selectedBrand khi URL searchParams thay đổi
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
            <Cpu size={18} className="text-accent" />
            <span>KHO MÁY TÍNH CHUYÊN NGHIỆP</span>
          </div>
          <h1>DÀN PC GAMING & ĐỒ HỌA CHUYÊN NGHIỆP</h1>
          <p>
            Tuyển chọn 30 bộ máy tính tối ưu hiệu năng cao nhất trong tầm giá, bảo hành 36 tháng linh kiện chính hãng.
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="filter-toolbar">
          {/* Search box */}
          <div className="toolbar-search">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              placeholder="Tìm theo tên chip, card hoặc cấu hình..."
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

        {/* Product Results Count */}
        <div className="results-count-bar">
          <span>Tìm thấy <strong>{pcs.length}</strong> bộ PC phù hợp</span>
        </div>

        {/* Product Grid / Loading / Empty */}
        {loading ? (
          <div className="loading-spinner">Đang nạp danh sách máy PC...</div>
        ) : pcs.length === 0 ? (
          <div className="empty-results-box coming-soon-box">
            <Sparkles size={52} className="text-accent" />
            <h3>
              {selectedBrand.toLowerCase() === 'apple' || searchTerm.toLowerCase().includes('apple') || searchTerm.toLowerCase().includes('mac')
                ? 'Sản phẩm Apple Mac & iMac chính hãng sẽ sớm có mặt trên gian hàng!'
                : `Sản phẩm ${searchTerm ? `"${searchTerm}"` : selectedBrand !== 'All' ? selectedBrand : 'này'} sẽ sớm có mặt trên gian hàng!`}
            </h3>
            <p>
              Lightning PC đang chuẩn bị nhập khẩu và kiểm định chất lượng các dòng máy chính hãng mới nhất.
              Quý khách vui lòng liên hệ Hotline <strong>1900 8888</strong> để được tư vấn và đặt trước với ưu đãi tốt nhất!
            </p>
            <button onClick={handleResetFilter} className="btn btn-primary">
              Xem Tất Cả PC Sẵn Hàng
            </button>
          </div>
        ) : (
          <div className="product-grid">
            {pcs.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PCPage;
