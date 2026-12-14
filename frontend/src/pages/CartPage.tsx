import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  Trash2,
  Minus,
  Plus,
  ShoppingBag,
  FileSpreadsheet,
  Image,
  Printer,
  CheckCircle
} from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { formatVND } from '../lib/formatters';

const PROVINCES = [
  'Hà Nội',
  'TP. Hồ Chí Minh',
  'Đà Nẵng',
  'Hải Phòng',
  'Cần Thơ',
  'Bắc Ninh',
  'Quảng Ninh',
  'Bình Dương',
  'Đồng Nai',
  'Khác'
];

const CartPage: React.FC = () => {
  const { cart, totalPrice, updateQuantity, removeFromCart, clearCart } = useCart();

  // State thông tin khách hàng
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [province, setProvince] = useState('');
  const [district, setDistrict] = useState('');
  const [note, setNote] = useState('');
  const [isCompanyInvoice, setIsCompanyInvoice] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'transfer'>('cod');
  const [orderSuccess, setOrderSuccess] = useState(false);

  // Xử lý gửi đơn đặt hàng
  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    if (!fullName.trim() || !phone.trim() || !address.trim()) {
      alert('Vui lòng điền đầy đủ Họ tên, Số điện thoại và Địa chỉ nhận hàng!');
      return;
    }

    setOrderSuccess(true);
    clearCart();
  };

  // In báo giá
  const handlePrintQuote = () => {
    window.print();
  };

  // Tải file Excel (CSV)
  const handleExportExcel = () => {
    if (cart.length === 0) return;

    let csvContent = 'data:text/csv;charset=utf-8,\uFEFF';
    csvContent += 'STT,Tên Sản Phẩm,Hãng,Số Lượng,Đơn Giá (VNĐ),Thành Tiền (VNĐ)\n';

    cart.forEach((item, index) => {
      const lineTotal = item.price * item.quantity;
      const cleanName = `"${item.name.replace(/"/g, '""')}"`;
      csvContent += `${index + 1},${cleanName},${item.brand || 'Chính hãng'},${item.quantity},${item.price},${lineTotal}\n`;
    });

    csvContent += `\nTổng cộng,,,,,"${totalPrice}"\n`;

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Bao_Gia_LightningPC_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Tải ảnh báo giá
  const handleDownloadImageQuote = () => {
    alert('Tính năng tải ảnh báo giá: Bạn có thể chọn In Báo Giá (Print) -> Chọn "Lưu dưới dạng PDF hoặc Ảnh" để có bản in đẹp nhất!');
    window.print();
  };

  // Nếu đặt hàng thành công
  if (orderSuccess) {
    return (
      <div className="cart-page">
        <div className="container cart-container">
          <div className="order-success-card">
            <div className="success-icon-wrap">
              <CheckCircle size={56} className="text-success" />
            </div>
            <h2>ĐẶT HÀNG THÀNH CÔNG!</h2>
            <p className="order-code">Mã đơn hàng: <strong>#LP-{Math.floor(100000 + Math.random() * 900000)}</strong></p>
            <p className="success-desc">
              Cảm ơn quý khách <strong>{fullName}</strong> đã đặt hàng tại <strong>Lightning PC</strong>.<br />
              Đội ngũ chuyên viên sẽ liên hệ theo số điện thoại <strong>{phone}</strong> để xác nhận và giao hàng hỏa tốc trong thời gian sớm nhất.
            </p>
            <div className="success-actions">
              <Link to="/" className="btn btn-primary btn-lg">
                <span>Tiếp tục mua hàng</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container cart-container">
        {/* 1. Header Bar: Tiêu đề bên trái, Link mua thêm bên phải */}
        <div className="cart-header-bar">
          <h1 className="cart-page-title">Giỏ hàng của bạn</h1>
          <Link to="/" className="btn-continue-shopping">
            <ChevronLeft size={16} />
            <span>Mua thêm sản phẩm khác</span>
          </Link>
        </div>

        {/* Nội dung khi giỏ hàng trống */}
        {cart.length === 0 ? (
          <div className="empty-cart-card">
            <div className="empty-cart-icon">
              <ShoppingBag size={54} />
            </div>
            <h3>Giỏ hàng của bạn đang trống</h3>
            <p>Hãy dạo một vòng gian hàng để chọn cho mình những món đồ ưng ý nhất nhé!</p>
            <Link to="/" className="btn btn-primary btn-lg" style={{ marginTop: '16px' }}>
              <span>Khám phá sản phẩm ngay</span>
            </Link>
          </div>
        ) : (
          <form onSubmit={handleOrderSubmit} className="cart-main-form">
            {/* 2. Danh sách sản phẩm trong giỏ */}
            <div className="cart-products-section">
              <div className="cart-section-top">
                <button
                  type="button"
                  onClick={clearCart}
                  className="btn-clear-cart"
                  title="Xóa toàn bộ giỏ hàng"
                >
                  Xóa giỏ hàng
                </button>
              </div>

              <div className="cart-items-list">
                {cart.map((item) => {
                  return (
                    <div key={item.id} className="cart-item-row">
                      {/* Ảnh Thumbnail */}
                      <div className="cart-item-thumb">
                        <img
                          src={item.image || 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=500'}
                          alt={item.name}
                        />
                      </div>

                      {/* Tên sản phẩm & Chi tiết */}
                      <div className="cart-item-info">
                        <Link to={`/product/${item.id}`} className="cart-item-title">
                          {item.name}
                        </Link>
                      </div>

                      {/* Bộ điều khiển số lượng */}
                      <div className="cart-item-qty-control">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          className="qty-change-btn"
                          title="Giảm 1"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="qty-val">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          className="qty-change-btn"
                          title="Tăng 1"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      {/* Giá tiền */}
                      <div className="cart-item-pricing">
                        <div className="cart-item-current-price">
                          {formatVND(item.price * item.quantity)}
                        </div>
                        {item.originalPrice && item.originalPrice > item.price && (
                          <div className="cart-item-old-price">
                            {formatVND(item.originalPrice * item.quantity)}
                          </div>
                        )}
                      </div>

                      {/* Nút Xóa Sản Phẩm */}
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="btn-remove-item"
                        title="Xóa sản phẩm này"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 3. Khối THÔNG TIN KHÁCH HÀNG */}
            <div className="cart-block-section">
              <h3 className="cart-block-title">THÔNG TIN KHÁCH HÀNG</h3>
              <div className="cart-form-grid">
                {/* Hàng 1: Họ tên */}
                <div className="form-field full-width">
                  <input
                    type="text"
                    required
                    placeholder="Họ tên*"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </div>

                {/* Hàng 2: Số điện thoại & Email */}
                <div className="form-field half-width">
                  <input
                    type="tel"
                    required
                    placeholder="Số điện thoại*"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
                <div className="form-field half-width">
                  <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                {/* Hàng 3: Địa chỉ */}
                <div className="form-field full-width">
                  <input
                    type="text"
                    required
                    placeholder="Địa chỉ*"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                </div>

                {/* Hàng 4: Tỉnh/Thành phố & Quận/Huyện */}
                <div className="form-field half-width">
                  <select
                    value={province}
                    onChange={(e) => setProvince(e.target.value)}
                  >
                    <option value="">Tỉnh/Thành phố</option>
                    {PROVINCES.map((p) => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>
                <div className="form-field half-width">
                  <input
                    type="text"
                    placeholder="Quận/Huyện"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                  />
                </div>

                {/* Hàng 5: Ghi chú */}
                <div className="form-field full-width">
                  <textarea
                    rows={3}
                    placeholder="Ghi chú"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                  />
                </div>

                {/* Checkbox hóa đơn công ty */}
                <div className="form-checkbox-row full-width">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={isCompanyInvoice}
                      onChange={(e) => setIsCompanyInvoice(e.target.checked)}
                    />
                    <span>Yêu cầu xuất hóa đơn công ty</span>
                  </label>
                </div>
              </div>
            </div>

            {/* 4. Khối PHƯƠNG THỨC THANH TOÁN */}
            <div className="cart-block-section">
              <h3 className="cart-block-title">PHƯƠNG THỨC THANH TOÁN</h3>
              <div className="payment-options-list">
                <label className="payment-option-label">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={paymentMethod === 'cod'}
                    onChange={() => setPaymentMethod('cod')}
                  />
                  <span>Thanh toán khi nhận hàng (COD)</span>
                </label>
              </div>
            </div>

            {/* 5. Khối TỔNG TIỀN */}
            <div className="cart-block-section cart-total-section">
              <h3 className="cart-block-title">TỔNG TIỀN</h3>
              <div className="cart-total-lines">
                <div className="total-line-row">
                  <span>Tổng cộng</span>
                  <span className="total-sub-val">{formatVND(totalPrice)}</span>
                </div>
                <div className="total-line-row grand-total-row">
                  <span>Thành tiền</span>
                  <span className="total-final-val">{formatVND(totalPrice)}</span>
                </div>
                <div className="vat-notice">(Giá đã bao gồm VAT)</div>
              </div>
            </div>

            {/* 6. Các nút hành động Đặt hàng & Trả góp */}
            <div className="cart-action-buttons">
              <button type="submit" className="btn-order-primary">
                ĐẶT HÀNG
              </button>

              <button
                type="button"
                onClick={() => alert('Chức năng Mua Trả Góp 0% lãi suất đang được kết nối với cổng ngân hàng đối tác!')}
                className="btn-installment"
              >
                MUA TRẢ GÓP
              </button>

              {/* Hàng 3 nút: Xuất Excel, Tải ảnh báo giá, In báo giá */}
              <div className="cart-quote-buttons-row">
                <button
                  type="button"
                  onClick={handleExportExcel}
                  className="btn-quote-outline"
                >
                  <FileSpreadsheet size={16} />
                  <span>TẢI FILE EXCEL</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadImageQuote}
                  className="btn-quote-outline"
                >
                  <Image size={16} />
                  <span>TẢI ẢNH BÁO GIÁ</span>
                </button>
                <button
                  type="button"
                  onClick={handlePrintQuote}
                  className="btn-quote-outline"
                >
                  <Printer size={16} />
                  <span>IN BÁO GIÁ</span>
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default CartPage;
