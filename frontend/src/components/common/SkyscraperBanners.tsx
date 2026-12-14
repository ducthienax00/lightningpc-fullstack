import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Zap } from 'lucide-react';

const SkyscraperBanners: React.FC = () => {
  const location = useLocation();

  if (location.pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <div className="skyscraper-ads-container">
      {/* 1. LEFT SKYSCRAPER */}
      <aside className="skyscraper-banner banner-left" aria-label="Quảng cáo Laptop">
        <Link to="/laptop" className="skyscraper-link">
          <div className="skyscraper-header">
            <span className="sky-tag">#BACK TO SCHOOL</span>
            <h4>TRẠM CHỌN LAPTOP</h4>
            <span className="sky-sub">CHUẨN NGÀNH 2026</span>
          </div>

          <div className="sky-voucher-badge">
            <span>VOUCHER ĐẾN</span>
            <strong>1.5 TRIỆU</strong>
          </div>

          <div className="sky-visual">
            <img
              src="https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=300"
              alt="Laptop Gaming Back to School"
              className="sky-img"
              loading="lazy"
            />
          </div>

          <div className="sky-footer-btn">
            <span>Xem thêm</span>
            <ArrowRight size={13} />
          </div>
        </Link>
      </aside>

      {/* 2. RIGHT SKYSCRAPER */}
      <aside className="skyscraper-banner banner-right" aria-label="Quảng cáo Mini PC">
        <Link to="/pc?search=mini" className="skyscraper-link">
          <div className="skyscraper-header right-theme">
            <span className="sky-tag yellow">
              <Zap size={12} />
              <span>MINI PC &amp; AI</span>
            </span>
            <h4>NHỎ GỌN</h4>
            <span className="sky-sub">TIỆN LỢI ĐỈNH CAO</span>
          </div>

          <div className="sky-voucher-badge orange">
            <span>ƯU ĐÃI CHO HS-SV</span>
            <strong>GIẢM TỚI 15%</strong>
          </div>

          <div className="sky-visual">
            <img
              src="https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=300"
              alt="Mini PC Gaming"
              className="sky-img"
              loading="lazy"
            />
          </div>

          <div className="sky-footer-btn yellow">
            <span>Xem thêm</span>
            <ArrowRight size={13} />
          </div>
        </Link>
      </aside>
    </div>
  );
};

export default SkyscraperBanners;
