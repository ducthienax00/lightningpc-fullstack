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
  CheckCircle,
  Truck,
  CreditCard,
  AlertCircle,
  Info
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
  const { cart, totalItems, totalPrice, updateQuantity, removeFromCart, clearCart } = useCart();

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
  const [orderCode, setOrderCode] = useState('');
  const [cartNotice, setCartNotice] = useState<{ type: 'error' | 'info'; text: string } | null>(null);

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    if (!fullName.trim() || !phone.trim() || !address.trim()) {
      setCartNotice({
        type: 'error',
        text: 'Vui lòng điền đầy đủ Họ tên, Số điện thoại và Địa chỉ nhận hàng!'
      });
      return;
    }

    setCartNotice(null);
    setOrderCode(`#LP-${Math.floor(100000 + Math.random() * 900000)}`);
    setOrderSuccess(true);
    clearCart();
    window.scrollTo(0, 0);
  };

  const handlePrintQuote = () => {
    window.print();
  };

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

  const handleDownloadImageQuote = () => {
    setCartNotice({
      type: 'info',
      text: 'Mẹo: Chọn "Save as PDF / Lưu dưới dạng PDF" trong hộp thoại In để xuất bản báo giá chuẩn sắc nét!'
    });
    window.print();
  };

  if (orderSuccess) {
    return (
      <div className="cart-page">
        <div className="container cart-narrow-container">
          <div className="order-success-card">
            <div className="success-icon-wrap">
              <CheckCircle size={56} className="text-success" />
            </div>
            <h2>ĐẶT HÀNG THÀNH CÔNG!</h2>
            <p className="order-code">
              Mã đơn hàng: <strong>{orderCode}</strong>
            </p>
            <p className="success-desc">
              Cảm ơn quý khách <strong>{fullName}</strong> đã đặt hàng tại <strong>Lightning PC</strong>.
              <br />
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
        {/* 1. Header Bar */}
        <div className="cart-header-bar">
          <div>
            <h1 className="cart-page-title">Giỏ hàng &amp; Thanh toán</h1>
            {cart.length > 0 && (
              <p className="cart-page-subtitle">Hiện có {totalItems} sản phẩm trong đơn hàng của bạn</p>
            )}
          </div>
          <Link to="/" className="btn-continue-shopping">
            <ChevronLeft size={16} />
            <span>Mua thêm sản phẩm khác</span>
          </Link>
        </div>

        {cartNotice && (
          <div className={`cart-notice-banner ${cartNotice.type}`} role="alert">
            {cartNotice.type === 'error' ? <AlertCircle size={18} /> : <Info size={18} />}
            <span>{cartNotice.text}</span>
          </div>
        )}

        {cart.length === 0 ? (
          <div className="empty-cart-card">
            <div className="empty-cart-icon">
              <ShoppingBag size={52} />
            </div>
            <h3>Giỏ hàng của bạn đang trống</h3>
            <p>Hãy dạo một vòng gian hàng để chọn cho mình những bộ PC, Laptop hoặc linh kiện ưng ý nhất nhé!</p>
            <div className="empty-cart-actions">
              <Link to="/" className="btn btn-primary btn-lg">
                <span>Khám phá sản phẩm ngay</span>
              </Link>
              <Link to="/builder" className="btn btn-outline btn-lg">
                <span>Tự xây dựng cấu hình PC</span>
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleOrderSubmit} className="cart-layout-grid">
            {/* LEFT COLUMN: CART ITEMS & CUSTOMER INFO */}
            <div className="cart-left-col">
              {/* 2. Cart Items */}
              <div className="cart-products-section">
                <div className="cart-section-top">
                  <h2 className="cart-block-title no-margin">DANH SÁCH SẢN PHẨM</h2>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="btn-clear-cart"
                    title="Xóa toàn bộ giỏ hàng"
                  >
                    <Trash2 size={13} />
                    <span>Xóa tất cả</span>
                  </button>
                </div>

                <div className="cart-items-list">
                  {cart.map((item) => (
                    <div key={item.id} className="cart-item-row">
                      <div className="cart-item-thumb">
                        <img
                          src={item.image || 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=500'}
                          alt={item.name}
                        />
                      </div>

                      <div className="cart-item-info">
                        <Link to={`/product/${item.id}`} className="cart-item-title">
                          {item.name}
                        </Link>
                        {item.brand && <span className="cart-item-brand">{item.brand}</span>}
                      </div>

                      <div className="cart-item-qty-control">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          className="qty-change-btn"
                          aria-label="Giảm số lượng"
                          title="Giảm 1"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="qty-val">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          className="qty-change-btn"
                          aria-label="Tăng số lượng"
                          title="Tăng 1"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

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

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="btn-remove-item"
                        aria-label={`Xóa ${item.name}`}
                        title="Xóa sản phẩm này"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3. Customer Delivery Form */}
              <div className="cart-block-section">
                <h2 className="cart-block-title">THÔNG TIN NGƯỜI NHẬN HÀNG</h2>
                <div className="cart-form-grid">
                  <div className="form-field full-width">
                    <label htmlFor="cart-fullname" className="cart-field-label">
                      Họ và tên người nhận <span className="req-star">*</span>
                    </label>
                    <input
                      id="cart-fullname"
                      type="text"
                      required
                      placeholder="Nhập họ và tên đầy đủ"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                    />
                  </div>

                  <div className="form-field half-width">
                    <label htmlFor="cart-phone" className="cart-field-label">
                      Số điện thoại <span className="req-star">*</span>
                    </label>
                    <input
                      id="cart-phone"
                      type="tel"
                      required
                      placeholder="Ví dụ: 0988 123 456"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>

                  <div className="form-field half-width">
                    <label htmlFor="cart-email" className="cart-field-label">
                      Email nhận hóa đơn
                    </label>
                    <input
                      id="cart-email"
                      type="email"
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>

                  <div className="form-field half-width">
                    <label htmlFor="cart-province" className="cart-field-label">
                      Tỉnh / Thành phố
                    </label>
                    <select
                      id="cart-province"
                      value={province}
                      onChange={(e) => setProvince(e.target.value)}
                    >
                      <option value="">Chọn Tỉnh / Thành phố</option>
                      {PROVINCES.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-field half-width">
                    <label htmlFor="cart-district" className="cart-field-label">
                      Quận / Huyện
                    </label>
                    <input
                      id="cart-district"
                      type="text"
                      placeholder="Nhập Quận / Huyện"
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                    />
                  </div>

                  <div className="form-field full-width">
                    <label htmlFor="cart-address" className="cart-field-label">
                      Địa chỉ giao hàng chi tiết <span className="req-star">*</span>
                    </label>
                    <input
                      id="cart-address"
                      type="text"
                      required
                      placeholder="Số nhà, tên đường, phường/xã..."
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                    />
                  </div>

                  <div className="form-field full-width">
                    <label htmlFor="cart-note" className="cart-field-label">
                      Ghi chú đơn hàng (Tùy chọn)
                    </label>
                    <textarea
                      id="cart-note"
                      rows={3}
                      placeholder="Yêu cầu lắp đặt, cài sẵn phần mềm hoặc khung giờ nhận hàng..."
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                    />
                  </div>

                  <div className="form-checkbox-row full-width">
                    <label className="checkbox-label" htmlFor="cart-company-invoice">
                      <input
                        id="cart-company-invoice"
                        type="checkbox"
                        checked={isCompanyInvoice}
                        onChange={(e) => setIsCompanyInvoice(e.target.checked)}
                      />
                      <span>Yêu cầu xuất hóa đơn VAT công ty</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: PAYMENT & STICKY SUMMARY */}
            <div className="cart-right-col">
              {/* 4. Payment Method */}
              <div className="cart-block-section">
                <h2 className="cart-block-title">PHƯƠNG THỨC THANH TOÁN</h2>
                <div className="payment-options-list">
                  <label className={`payment-option-card ${paymentMethod === 'cod' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                    />
                    <Truck size={18} className="text-accent" />
                    <div>
                      <strong>Thanh toán khi nhận hàng (COD)</strong>
                      <span>Đồng kiểm cấu hình trước khi thanh toán</span>
                    </div>
                  </label>

                  <label className={`payment-option-card ${paymentMethod === 'transfer' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="transfer"
                      checked={paymentMethod === 'transfer'}
                      onChange={() => setPaymentMethod('transfer')}
                    />
                    <CreditCard size={18} className="text-accent" />
                    <div>
                      <strong>Chuyển khoản ngân hàng / VietQR</strong>
                      <span>Xác nhận tự động 24/7 — Miễn phí giao dịch</span>
                    </div>
                  </label>
                </div>
              </div>

              {/* 5. Order Summary & CTAs */}
              <div className="cart-block-section cart-total-section">
                <h2 className="cart-block-title">TÓM TẮT ĐƠN HÀNG</h2>
                <div className="cart-total-lines">
                  <div className="total-line-row">
                    <span>Tạm tính ({totalItems} món)</span>
                    <span className="total-sub-val">{formatVND(totalPrice)}</span>
                  </div>
                  <div className="total-line-row">
                    <span>Phí vận chuyển toàn quốc</span>
                    <span className="text-success font-bold">Miễn phí</span>
                  </div>
                  <div className="total-line-row grand-total-row">
                    <span>Tổng thanh toán</span>
                    <span className="total-final-val">{formatVND(totalPrice)}</span>
                  </div>
                  <div className="vat-notice">(Đã bao gồm VAT &amp; gói bảo hành chính hãng)</div>
                </div>

                <div className="cart-action-buttons">
                  <button type="submit" className="btn-order-primary">
                    ĐẶT HÀNG NGAY
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setCartNotice({
                        type: 'info',
                        text: 'Chương trình Trả góp 0% lãi suất hỗ trợ trực tiếp tại Showroom Hà Nội & TP.HCM hoặc qua Hotline 1900 8888.'
                      })
                    }
                    className="btn-installment"
                  >
                    TƯ VẤN MUA TRẢ GÓP 0%
                  </button>

                  <div className="cart-quote-buttons-row">
                    <button
                      type="button"
                      onClick={handleExportExcel}
                      className="btn-quote-outline"
                      title="Tải file báo giá CSV / Excel"
                    >
                      <FileSpreadsheet size={15} />
                      <span>EXCEL</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleDownloadImageQuote}
                      className="btn-quote-outline"
                      title="Lưu báo giá PDF / Ảnh"
                    >
                      <Image size={15} />
                      <span>PDF / ẢNH</span>
                    </button>
                    <button
                      type="button"
                      onClick={handlePrintQuote}
                      className="btn-quote-outline"
                      title="In báo giá cấu hình"
                    >
                      <Printer size={15} />
                      <span>IN BÁO GIÁ</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default CartPage;
