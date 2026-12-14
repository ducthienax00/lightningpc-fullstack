import React from 'react';
import { X, ShoppingCart, Plus, Minus, Trash2, ArrowRight, ShieldCheck } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { formatVND } from '../../lib/formatters';

const CartModal: React.FC = () => {
  // === 1. STATE QUẢN LÝ DỮ LIỆU ===
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    totalItems,
    totalPrice
  } = useCart();

  // Nếu modal không mở, không cần render
  if (!isCartOpen) return null;

  // === 2. GỌI API (EFFECTS) ===
  // Không có

  // === 3. HÀM XỬ LÝ LOGIC (HANDLERS) ===
  const handleCheckout = () => {
    alert(`🎉 ĐẶT HÀNG THÀNH CÔNG!\n\nCảm ơn bạn đã mua sắm tại Lightning PC.\nTổng thanh toán: ${formatVND(totalPrice)}\nĐơn hàng sẽ được nhân viên kỹ thuật xác nhận trong ít phút!`);
    clearCart();
    setIsCartOpen(false);
  };

  // === 4. RENDER GIAO DIỆN (TSX) ===
  return (
    <div className="cart-modal-backdrop" onClick={() => setIsCartOpen(false)}>
      <div className="cart-modal-drawer" onClick={(e) => e.stopPropagation()}>
        {/* Header Drawer */}
        <div className="cart-modal-header">
          <div className="cart-title-group">
            <ShoppingCart size={22} className="text-accent" />
            <h3>Giỏ Hàng Của Bạn</h3>
            <span className="cart-item-count-badge">({totalItems} món)</span>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="cart-close-btn"
            title="Đóng giỏ hàng"
          >
            <X size={20} />
          </button>
        </div>

        {/* List of Cart Items */}
        <div className="cart-modal-body">
          {cart.length === 0 ? (
            <div className="cart-empty-state">
              <div className="cart-empty-icon">
                <ShoppingCart size={48} />
              </div>
              <h4>Giỏ hàng đang trống</h4>
              <p>Hãy dạo một vòng để chọn cho mình bộ PC, laptop hoặc linh kiện ưng ý nhé!</p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="btn btn-primary"
              >
                Tiếp tục mua sắm
              </button>
            </div>
          ) : (
            <div className="cart-items-list">
              {cart.map((item) => (
                <div key={item.id} className="cart-item-card">
                  <img src={item.image} alt={item.name} className="cart-item-img" />

                  <div className="cart-item-info">
                    <h5 className="cart-item-name">{item.name}</h5>
                    <div className="cart-item-price-row">
                      <span className="cart-item-price">{formatVND(item.price)}</span>
                      {item.originalPrice && item.originalPrice > item.price && (
                        <span className="cart-item-old-price">{formatVND(item.originalPrice)}</span>
                      )}
                    </div>

                    <div className="cart-item-controls">
                      {/* Tăng giảm số lượng */}
                      <div className="quantity-counter">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="qty-btn"
                          title="Giảm 1"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="qty-number">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="qty-btn"
                          title="Tăng 1"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      {/* Xóa món */}
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="item-delete-btn"
                        title="Xóa khỏi giỏ"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Checkout Drawer */}
        {cart.length > 0 && (
          <div className="cart-modal-footer">
            <div className="cart-trust-banner">
              <ShieldCheck size={16} className="text-accent" />
              <span>Bảo hành chính hãng - Đổi mới 30 ngày</span>
            </div>

            <div className="cart-summary-row">
              <span className="summary-label">Tổng thanh toán:</span>
              <span className="summary-amount">{formatVND(totalPrice)}</span>
            </div>

            <div className="cart-footer-buttons">
              <button
                onClick={() => setIsCartOpen(false)}
                className="btn btn-outline"
              >
                Chọn thêm đồ
              </button>
              <button
                onClick={handleCheckout}
                className="btn btn-primary btn-checkout"
              >
                <span>Thanh toán ngay</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartModal;
