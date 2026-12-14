import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Sparkles, ArrowRight, Zap, Gift } from 'lucide-react';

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
    desc: 'Voucher dành cho Học sinh - Sinh viên - Giáo viên - Giảng viên',
    link: '/laptop',
    image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=900',
    vouchers: ['-200k', '-300k', '-400k', '-500k', '-1 Triệu', '-1.5 Triệu']
  },
  {
    id: 2,
    badge: 'SIÊU PHẨM MÙA HÈ',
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
    desc: 'Hơn 300+ mã CPU, Mainboard, VGA, Case Bể Cá từ ASUS, MSI, GIGABYTE, Lian Li',
    link: '/builder',
    image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=900'
  },
  {
    id: 4,
    badge: 'LỄ HỘI LINH KIỆN PC',
    title: 'VGA RTX 4070 SUPER & RX 7800 XT',
    highlight: 'GIẢM ĐẾN 25%',
    desc: 'Bảo hành chính hãng 36 tháng tận tâm, 1 đổi 1 trong 30 ngày',
    link: '/builder',
    image: 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=900'
  }
];

const HeroBannerSlider: React.FC = () => {
  // === 1. STATE QUẢN LÝ SLIDER ===
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  // === 2. TỰ ĐỘNG CHẠY SLIDE (EFFECTS) ===
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [isPaused]);

  // === 3. HÀM XỬ LÝ (HANDLERS) ===
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const active = SLIDES[currentSlide];

  // === 4. RENDER GIAO DIỆN (TSX) ===
  return (
    <div
      className="hero-slider-wrapper"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* 1. SLIDER CHÍNH TỰ ĐỘNG CHUYỂN SLIDE */}
      <div className="hero-main-carousel">
        <div className="carousel-slide-content">
          <div className="carousel-text-area">
            <span className="carousel-badge">
              <Sparkles size={14} />
              {active.badge}
            </span>
            <h2 className="carousel-title">
              {active.title} <br />
              <span className="highlight-text">{active.highlight}</span>
            </h2>
            <p className="carousel-desc">{active.desc}</p>

            {/* Khối Voucher (Nếu có) */}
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

        {/* Nút điều hướng Trái / Phải */}
        <button onClick={prevSlide} className="carousel-nav-btn prev-btn" aria-label="Slide trước">
          <ChevronLeft size={22} />
        </button>
        <button onClick={nextSlide} className="carousel-nav-btn next-btn" aria-label="Slide sau">
          <ChevronRight size={22} />
        </button>

        {/* Chấm tròn chỉ số (Dots) */}
        <div className="carousel-dots-group">
          {SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`dot-indicator ${idx === currentSlide ? 'active' : ''}`}
              aria-label={`Chuyển tới slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* 2. HAI BANNER PHỤ BÊN DƯỚI (SUB PROMO CARDS) */}
      <div className="hero-sub-promo-grid">
        {/* Card 1: Mini PC */}
        <Link to="/pc" className="sub-promo-card promo-mini-pc">
          <div className="sub-promo-info">
            <span className="sub-tag">MINI PC</span>
            <h3>Giải pháp máy tính nhỏ gọn, mạnh mẽ</h3>
            <p>Tối ưu không gian cho góc làm việc & văn phòng hiện đại</p>
            <span className="sub-btn-fake">
              Mua ngay <ArrowRight size={13} />
            </span>
          </div>
          <div className="sub-promo-thumb">
            <img
              src="https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=350"
              alt="Mini PC"
            />
          </div>
        </Link>

        {/* Card 2: Laptop Tựu Trường */}
        <Link to="/laptop" className="sub-promo-card promo-back-school">
          <div className="sub-promo-info">
            <span className="sub-tag orange">ƯU ĐÃI SINH VIÊN</span>
            <h3>Bật mood tựu trường - Đón bão deal hời</h3>
            <p>Giảm sốc tới 50% & tặng chuột không dây, balo thời trang</p>
            <span className="sub-btn-fake orange">
              Trải nghiệm ngay <ArrowRight size={13} />
            </span>
          </div>
          <div className="sub-promo-thumb">
            <img
              src="https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=350"
              alt="Laptop Ưu Đãi"
            />
          </div>
        </Link>
      </div>
    </div>
  );
};

export default HeroBannerSlider;
