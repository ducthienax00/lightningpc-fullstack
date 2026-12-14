import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { RotateCcw, Search, Cpu, Sparkles } from 'lucide-react';
import productService from '../services/productService';
import ProductCard from '../components/product/ProductCard';
import { PRICE_RANGES, SORT_OPTIONS } from '../lib/constants';
import { Product } from '../types';

const PCPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';
  const initialBrand = searchParams.get('brand') || 'All';

  const [pcs, setPcs] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>(initialSearch);
  const [selectedBrand, setSelectedBrand] = useState<string>(initialBrand);
  const [selectedPriceRange, setSelectedPriceRange] = useState<number>(0);
  const [sortBy, setSortBy] = useState<string>('default');

  const brands = ['All', 'LightningPC', 'ASUS ROG', 'MSI', 'GIGABYTE'];

  useEffect(() => {
    const fetchPcs = async () => {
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
            <Cpu size={18} className="text-accent" />
            <span>KHO MÁY TÍNH CHUYÊN NGHIỆP</span>
          </div>
          <h1>DÀN PC GAMING &amp; ĐỒ HỌA CHUYÊN NGHIỆP</h1>
          <p>
            Tuyển chọn các bộ máy tính tối ưu hiệu năng cao nhất trong tầm giá, bảo hành 36 tháng linh kiện chính hãng.
          </p>
        </div>

        <div className="filter-toolbar">
          <div className="toolbar-search">
            <label htmlFor="pc-search-input" className="sr-only">
              Tìm kiếm dàn máy PC
            </label>
            <Search size={18} className="search-icon" />
            <input
              id="pc-search-input"
              type="search"
              placeholder="Tìm theo tên chip, card hoặc cấu hình..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="filter-group">
            <label htmlFor="pc-brand-select" className="filter-label">
              Hãng:
            </label>
            <select
              id="pc-brand-select"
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
            <label htmlFor="pc-price-select" className="filter-label">
              Mức giá:
            </label>
            <select
              id="pc-price-select"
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
            <label htmlFor="pc-sort-select" className="filter-label">
              Sắp xếp:
            </label>
            <select
              id="pc-sort-select"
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
            Tìm thấy <strong>{pcs.length}</strong> bộ PC phù hợp
          </span>
        </div>

        {loading ? (
          <div className="loading-spinner">Đang nạp danh sách máy PC...</div>
        ) : pcs.length === 0 ? (
          <div className="empty-results-box coming-soon-box">
            <Sparkles size={48} className="text-accent" />
            <h3>
              {selectedBrand.toLowerCase() === 'apple' ||
              searchTerm.toLowerCase().includes('apple') ||
              searchTerm.toLowerCase().includes('mac')
                ? 'Sản phẩm Apple Mac & iMac chính hãng sẽ sớm có mặt trên gian hàng!'
                : `Không tìm thấy cấu hình ${searchTerm ? `"${searchTerm}"` : selectedBrand !== 'All' ? selectedBrand : 'phù hợp'}!`}
            </h3>
            <p>
              Hãy thử điều chỉnh mức giá, từ khóa tìm kiếm hoặc liên hệ Hotline <strong>1900 8888</strong> để được kỹ thuật viên build cấu hình theo yêu cầu.
            </p>
            <button type="button" onClick={handleResetFilter} className="btn btn-primary">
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
