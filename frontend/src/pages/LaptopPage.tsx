import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { RotateCcw, Search, Laptop, Sparkles } from 'lucide-react';
import productService from '../services/productService';
import ProductCard from '../components/product/ProductCard';
import { PRICE_RANGES, SORT_OPTIONS } from '../lib/constants';
import { Product } from '../types';

const LaptopPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';
  const initialBrand = searchParams.get('brand') || 'All';

  const [laptops, setLaptops] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>(initialSearch);
  const [selectedBrand, setSelectedBrand] = useState<string>(initialBrand);
  const [selectedPriceRange, setSelectedPriceRange] = useState<number>(0);
  const [sortBy, setSortBy] = useState<string>('default');

  const brands = ['All', 'Apple', 'ASUS', 'Acer', 'MSI', 'Lenovo', 'Dell', 'Gigabyte'];

  useEffect(() => {
    const fetchLaptops = async () => {
      try {
        setLoading(true);
        const priceFilter = PRICE_RANGES[selectedPriceRange];
        const params = {
          search: searchTerm || undefined,
          brand: selectedBrand !== 'All' ? selectedBrand : undefined,
          minPrice: priceFilter && priceFilter.min !== null ? priceFilter.min : undefined,
          maxPrice: priceFilter && priceFilter.max !== null ? priceFilter.max : undefined,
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

  useEffect(() => {
    const q = searchParams.get('search');
    setSearchTerm(q !== null ? q : '');

    const b = searchParams.get('brand');
    setSelectedBrand(b !== null ? b : 'All');
  }, [searchParams]);

  const handleResetFilter = () => {
    setSearchTerm('');
    setSelectedBrand('All');
    setSelectedPriceRange(0);
    setSortBy('default');
    setSearchParams({});
  };

  return (
    <div className="category-page">
      <div className="container">
        <div className="page-header-banner">
          <div className="header-badge">
            <Laptop size={18} className="text-accent" />
            <span>LAPTOP CHÍNH HÃNG</span>
          </div>
          <h1>LAPTOP GAMING &amp; ĐỒ HỌA CAO CẤP</h1>
          <p>
            Tổng hợp các mẫu Laptop Gaming &amp; Workstation từ ASUS ROG, TUF, Acer Nitro, MSI, Legion trang bị GPU RTX thế hệ mới nhất.
          </p>
        </div>

        <div className="filter-toolbar">
          <div className="toolbar-search">
            <label htmlFor="laptop-search-input" className="sr-only">
              Tìm kiếm mẫu Laptop
            </label>
            <Search size={18} className="search-icon" />
            <input
              id="laptop-search-input"
              type="search"
              placeholder="Tìm theo tên máy, chip i7/i9 hoặc card RTX..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="filter-group">
            <label htmlFor="laptop-brand-select" className="filter-label">
              Hãng:
            </label>
            <select
              id="laptop-brand-select"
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

          <div className="filter-group">
            <label htmlFor="laptop-price-select" className="filter-label">
              Mức giá:
            </label>
            <select
              id="laptop-price-select"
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

          <div className="filter-group">
            <label htmlFor="laptop-sort-select" className="filter-label">
              Sắp xếp:
            </label>
            <select
              id="laptop-sort-select"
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

          <button
            type="button"
            onClick={handleResetFilter}
            className="btn-reset-filter"
            title="Đặt lại bộ lọc"
          >
            <RotateCcw size={15} />
            <span>Làm mới</span>
          </button>
        </div>

        <div className="results-count-bar">
          <span>
            Tìm thấy <strong>{laptops.length}</strong> mẫu Laptop phù hợp
          </span>
        </div>

        {loading ? (
          <div className="loading-spinner">Đang nạp danh sách Laptop...</div>
        ) : laptops.length === 0 ? (
          <div className="empty-results-box coming-soon-box">
            <Sparkles size={48} className="text-accent" />
            <h3>
              {selectedBrand === 'Apple'
                ? 'Sản phẩm Apple MacBook chính hãng sẽ sớm có mặt trên gian hàng!'
                : 'Không tìm thấy mẫu Laptop nào phù hợp!'}
            </h3>
            <p>
              {selectedBrand === 'Apple'
                ? 'Lightning PC đang chuẩn bị nhập khẩu chính hãng các dòng MacBook Air, MacBook Pro M3/M4 Series. Quý khách vui lòng liên hệ Hotline 1900 8888 để đặt trước!'
                : 'Hãy thử thay đổi từ khóa tìm kiếm hoặc bấm nút làm mới bộ lọc phía trên.'}
            </p>
            <button type="button" onClick={handleResetFilter} className="btn btn-primary">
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
