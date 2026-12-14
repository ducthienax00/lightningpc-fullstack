import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Cpu, Laptop } from 'lucide-react';
import productService from '../services/productService';
import ProductCard from '../components/product/ProductCard';
import FlashSaleBanner from '../components/common/FlashSaleBanner';
import HeroBannerSlider from '../components/home/HeroBannerSlider';
import { Product } from '../types';

type SaleProduct = Product & { isSale?: boolean };

const HomePage: React.FC = () => {
  const [pcs, setPcs] = useState<SaleProduct[]>([]);
  const [laptops, setLaptops] = useState<SaleProduct[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [pcsRes, laptopsRes] = await Promise.all([
          productService.getPcs(),
          productService.getLaptops()
        ]);

        setPcs(pcsRes?.data || []);
        setLaptops(laptopsRes?.data || []);
      } catch (err) {
        console.error('Lỗi khi nạp dữ liệu trang chủ:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const flashSaleItems = [...pcs, ...laptops]
    .filter((item) => item.isSale || (item.discount && item.discount > 0))
    .slice(0, 4);
  const featuredPcs = pcs.slice(0, 8);
  const featuredLaptops = laptops.slice(0, 8);

  return (
    <div className="home-page">
      {/* 1. HERO BANNER SLIDER */}
      <section className="section-hero-slider">
        <div className="container">
          <HeroBannerSlider />
        </div>
      </section>

      {/* 2. FLASH SALE SECTION */}
      <section className="section-flash-sale">
        <div className="container">
          <FlashSaleBanner />
          {loading ? (
            <div className="loading-spinner">Đang tải sản phẩm Flash Sale...</div>
          ) : (
            <div className="product-grid">
              {flashSaleItems.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 3. PC BUILDER TEASER BANNER */}
      <section className="section-builder-teaser">
        <div className="container">
          <div className="builder-teaser-card">
            <div className="teaser-info">
              <span className="teaser-badge">TÍNH NĂNG ĐẶC BIỆT</span>
              <h2>TỰ TAY CHỌN TỪNG MÓN CHO DÀN PC MƠ ƯỚC</h2>
              <p>
                Hệ thống PC Builder với 11 nhóm linh kiện (CPU Intel/AMD AM5, Mainboard, RAM DDR5, VGA RTX 40 / RX 7000, SSD Gen5, Tản nhiệt LCD...), tự động kiểm tra tương thích &amp; tính toán tổng chi phí thời gian thực!
              </p>
              <Link to="/builder" className="btn btn-accent btn-lg">
                <span>Bắt Đầu Xây Dựng Cấu Hình Ngay</span>
                <ArrowRight size={18} />
              </Link>
            </div>
            <div className="teaser-graphic">
              <div className="tech-chip-grid">
                <div className="chip">Core Ultra &amp; Ryzen 9000</div>
                <div className="chip">RTX 4090 / 4080 Super</div>
                <div className="chip">DDR5 6000 — 7200MHz</div>
                <div className="chip">PCIe Gen5 11.700MB/s</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PC GAMING SECTION */}
      <section className="section-products">
        <div className="container">
          <div className="section-header">
            <div className="section-title-group">
              <Cpu size={26} className="text-accent" />
              <div>
                <h2 className="section-title">PC Gaming, Đồ Họa &amp; PC AI Bán Chạy</h2>
                <p className="section-subtitle">
                  Tối ưu hiệu năng cho Cyberpunk 2077, Black Myth Wukong, Premiere 4K &amp; Deep Learning
                </p>
              </div>
            </div>
            <Link to="/pc" className="section-more-link">
              <span>Xem tất cả dàn máy</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          {loading ? (
            <div className="loading-spinner">Đang tải danh sách PC...</div>
          ) : (
            <div className="product-grid">
              {featuredPcs.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 5. LAPTOP GAMING SECTION */}
      <section className="section-products bg-alt">
        <div className="container">
          <div className="section-header">
            <div className="section-title-group">
              <Laptop size={26} className="text-accent" />
              <div>
                <h2 className="section-title">Laptop Gaming &amp; Workstation</h2>
                <p className="section-subtitle">
                  ASUS ROG, TUF, Acer Nitro, MSI, Legion — Màn hình 144Hz — 240Hz sắc nét
                </p>
              </div>
            </div>
            <Link to="/laptop" className="section-more-link">
              <span>Xem tất cả mẫu Laptop</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          {loading ? (
            <div className="loading-spinner">Đang tải danh sách Laptop...</div>
          ) : (
            <div className="product-grid">
              {featuredLaptops.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
