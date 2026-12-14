import React from 'react';
import { Shield, Truck, RefreshCw, Cpu, Code2, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  // === 4. RENDER GIAO DIỆN (TSX) ===
  return (
    <footer className="site-footer">
      {/* Policy highlights */}
      <div className="footer-policies">
        <div className="container footer-policies-grid">
          <div className="policy-card">
            <div className="policy-icon-wrapper">
              <Truck size={24} />
            </div>
            <div>
              <h4>Miễn phí vận chuyển</h4>
              <p>Giao hàng hỏa tốc toàn quốc, đóng gói chuyên dụng chống sốc</p>
            </div>
          </div>

          <div className="policy-card">
            <div className="policy-icon-wrapper">
              <RefreshCw size={24} />
            </div>
            <div>
              <h4>Đổi mới 30 ngày</h4>
              <p>Lỗi 1 đổi 1 ngay lập tức nếu phát sinh lỗi từ nhà sản xuất</p>
            </div>
          </div>

          <div className="policy-card">
            <div className="policy-icon-wrapper">
              <Shield size={24} />
            </div>
            <div>
              <h4>Bảo hành chính hãng</h4>
              <p>Cam kết 100% linh kiện chính hãng, bảo hành tận nhà tại HN & HCM</p>
            </div>
          </div>

          <div className="policy-card">
            <div className="policy-icon-wrapper">
              <Cpu size={24} />
            </div>
            <div>
              <h4>Hỗ trợ kỹ thuật 24/7</h4>
              <p>Đội ngũ chuyên viên tư vấn ráp máy tối ưu hiệu năng trên giá thành</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Info */}
      <div className="footer-content">
        <div className="container footer-grid">
          {/* Column 1: Brand & Author */}
          <div className="footer-col brand-col">
            <div className="footer-logo">
              <span className="logo-badge">⚡</span>
              <span className="logo-title">Lightning PC</span>
            </div>
            <p className="footer-desc">
              Hệ thống bán lẻ máy tính Gaming, Laptop cao cấp & Công cụ xây dựng cấu hình PC chuyên nghiệp phong cách GearVN, HACOM.
            </p>
            <div className="author-badge">
              <strong>Lập trình viên:</strong> Hoàng Đức Thiện
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-col">
            <h4 className="footer-heading">Danh mục sản phẩm</h4>
            <ul className="footer-links">
              <li><Link to="/pc">PC Gaming & Esports</Link></li>
              <li><Link to="/pc">PC Đồ Họa - Render 3D</Link></li>
              <li><Link to="/laptop">Laptop Gaming RTX 40 Series</Link></li>
              <li><Link to="/laptop">Laptop Văn Phòng Mỏng Nhẹ</Link></li>
              <li><Link to="/builder">Công cụ Tự Xây Dựng PC</Link></li>
            </ul>
          </div>

          {/* Column 3: Customer Service */}
          <div className="footer-col">
            <h4 className="footer-heading">Chính sách & Hỗ trợ</h4>
            <ul className="footer-links">
              <li><a href="#guide">Hướng dẫn xây dựng cấu hình PC</a></li>
              <li><a href="#payment">Hình thức thanh toán & Trả góp</a></li>
              <li><a href="#warranty">Chính sách bảo hành & Đổi trả</a></li>
              <li><a href="#shipping">Chính sách vận chuyển & Giao nhận</a></li>
              <li><a href="#terms">Điều khoản dịch vụ</a></li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="footer-col">
            <h4 className="footer-heading">Thông tin liên hệ</h4>
            <ul className="footer-contact">
              <li>
                <MapPin size={16} />
                <span>Showroom: Cầu Giấy, Hà Nội & Quận 10, TP. Hồ Chí Minh</span>
              </li>
              <li>
                <Phone size={16} />
                <span>Tư vấn mua hàng: 1900 8888 (8h00 - 21h30)</span>
              </li>
              <li>
                <Mail size={16} />
                <span>Email: contact@lightningpc.vn</span>
              </li>
              <li>
                <Code2 size={16} />
                <span>GitHub: github.com/hoangducthien</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© {new Date().getFullYear()} Lightning PC Platform. Bản quyền thuộc về Hoàng Đức Thiện.</p>
          <div className="footer-tech-stack">
            <span>Powered by React 19 + TypeScript & Node.js Express</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
