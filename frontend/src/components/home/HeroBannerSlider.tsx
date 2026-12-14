import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Sparkles, ArrowRight } from 'lucide-react';

interface SlideItem {
  id: number;
  badge: string;
  title: string;
  highlight: string;
  desc: string;
  link: string;
  image: string;
  vouchers?: string[];
}

const SLIDES: SlideItem[] = [
  {
    id: 1,
    badge: '#BACK TO SCHOOL 2026',
    title: 'TRẠM CHỌN LAPTOP',
    highlight: 'CHUẨN NGÀNH',
    desc: 'Voucher dành cho Học sinh — Sinh viên — Giáo viên — Giảng viên',
    link: '/laptop',
    image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=900',
    vouchers: ['-200k', '-300k', '-400k', '-500k', '-1 Triệu', '-1.5 Triệu']
  },
  {
    id: 2,
    badge: 'SIÊU PHẨM HIỆU NĂNG',
    title: 'DÀN PC GAMING & AI',
    highlight: 'CORE ULTRA & RTX 40',
    desc: 'Hiệu năng đỉnh cao với NPU AI thế hệ mới, chiến mượt mà mọi tựa game AAA',
    link: '/pc',
    image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=900'
  },
  {
    id: 3,
    badge: 'XÂY DỰNG CẤU HÌNH ĐỘC QUYỀN',
    title: 'TỰ TAY CHỌN TỪNG MÓN',
    highlight: 'DÀN PC MƠ ƯỚC',
    desc: 'Hơn 240+ mã CPU, Mainboard, VGA, Case Panorama từ ASUS, MSI, GIGABYTE, Lian Li',
    link: '/builder',
    image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=900'
  },
  {
    id: 4,
    badge: 'LỄ HỘI LINH KIỆN PC',
    title: 'VGA RTX 4070 SUPER & RX 7800 XT',
    highlight: 'GIẢM ĐẾN 25%',
    desc: 'Bảo hành chính hãng 36 tháng tận tâm, 1 đổi 1 trong 30 ngày đầu',
    link: '/components?type=vga',
    image: 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=900'
  }
];

const HeroBannerSlider: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  useEffect(() => {
    if (isPaused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [isPaused]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const active = SLIDES[currentSlide];

  return (
    <div
      className="hero-slider-wrapper"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* 1. MAIN CAROUSEL */}
      <div className="hero-main-carousel" aria-roledescription="carousel" aria-label="Khuyến mãi nổi bật">
        <div className="carousel-slide-content">
          <div className="carousel-text-area">
            <span className="carousel-badge">
              <Sparkles size={14} />
              <span>{active.badge}</span>
            </span>
            <h2 className="carousel-title">
              {active.title} <br />
              <span className="highlight-text">{active.highlight}</span>
            </h2>
            <p className="carousel-desc">{active.desc}</p>

            {active.vouchers && (
              <div className="carousel-vouchers-grid">
                {active.vouchers.map((v, i) => (
                  <span key={i} className="voucher-pill">
                    {v}
                  </span>
                ))}
              </div>
            )}

            <div className="carousel-cta-row">
              <Link to={active.link} className="btn btn-primary btn-lg">
                <span>Khám Phá Ngay</span>
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          <div className="carousel-image-area">
            <img src={active.image} alt={active.title} className="carousel-img" />
          </div>
        </div>

        <button
          type="button"
          onClick={prevSlide}
          className="carousel-nav-btn prev-btn"
          aria-label="Slide trước"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          className="carousel-nav-btn next-btn"
          aria-label="Slide tiếp theo"
        >
          <ChevronRight size={20} />
        </button>

        <div className="carousel-dots-group" role="tablist" aria-label="Chọn slide">
          {SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={idx === currentSlide}
              onClick={() => setCurrentSlide(idx)}
              className={`dot-indicator ${idx === currentSlide ? 'active' : ''}`}
              aria-label={`Chuyển tới slide ${idx + 1}: ${slide.title}`}
            />
          ))}
        </div>
      </div>

      {/* 2. SUB PROMO CARDS */}
      <div className="hero-sub-promo-grid">
        <Link to="/pc?search=mini" className="sub-promo-card promo-mini-pc">
          <div className="sub-promo-info">
            <span className="sub-tag">MINI PC</span>
            <h3>Giải pháp máy tính nhỏ gọn, mạnh mẽ</h3>
            <p>Tối ưu không gian cho góc làm việc &amp; văn phòng hiện đại</p>
            <span className="sub-btn-fake">
              <span>Mua ngay</span>
              <ArrowRight size={13} />
            </span>
          </div>
          <div className="sub-promo-thumb">
            <img
              src="https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=350"
              alt="Mini PC gọn nhẹ"
              loading="lazy"
            />
          </div>
        </Link>

        <Link to="/laptop" className="sub-promo-card promo-back-school">
          <div className="sub-promo-info">
            <span className="sub-tag orange">ƯU ĐÃI SINH VIÊN</span>
            <h3>Bật mood tựu trường — Đón bão deal hời</h3>
            <p>Giảm sốc &amp; tặng kèm chuột không dây, balo chống sốc cao cấp</p>
            <span className="sub-btn-fake orange">
              <span>Trải nghiệm ngay</span>
              <ArrowRight size={13} />
            </span>
          </div>
          <div className="sub-promo-thumb">
            <img
              src="https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=350"
              alt="Laptop ưu đãi sinh viên"
              loading="lazy"
            />
          </div>
        </Link>
      </div>
    </div>
  );
};

export default HeroBannerSlider;
