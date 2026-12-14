import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, ShoppingCart, Plus, Minus, Trash2, ArrowRight, ShieldCheck } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { formatVND } from '../../lib/formatters';

const CartModal: React.FC = () => {
  const navigate = useNavigate();
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    totalItems,
    totalPrice
  } = useCart();

  useEffect(() => {
    if (!isCartOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsCartOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isCartOpen, setIsCartOpen]);

  if (!isCartOpen) return null;

  const handleGoToCheckout = () => {
    setIsCartOpen(false);
    navigate('/cart');
  };

  return (
    <div
      className="cart-modal-overlay"
      onClick={() => setIsCartOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Giỏ hàng nhanh"
    >
      <aside className="cart-modal-panel" onClick={(e) => e.stopPropagation()}>
        {/* Header Drawer */}
        <div className="cart-modal-header">
          <div className="cart-modal-title">
            <ShoppingCart size={20} className="text-accent" />
            <h3>Giỏ Hàng Của Bạn</h3>
            <span className="cart-item-count-badge">{totalItems}</span>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            className="btn-close-cart"
            aria-label="Đóng giỏ hàng"
            title="Đóng giỏ hàng"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="cart-modal-body">
          {cart.length === 0 ? (
            <div className="cart-empty-state">
              <div className="cart-empty-icon">
                <ShoppingCart size={44} />
              </div>
              <h4>Giỏ hàng đang trống</h4>
              <p>Hãy chọn cho mình bộ PC, Laptop hoặc linh kiện ưng ý nhất nhé!</p>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="btn btn-primary"
              >
                Tiếp tục mua sắm
              </button>
            </div>
          ) : (
            <div className="cart-modal-list">
              {cart.map((item) => (
                <div key={item.id} className="cart-modal-item">
                  <img
                    src={item.image || 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=300'}
                    alt={item.name}
                    className="cart-modal-img"
                  />

                  <div className="cart-modal-details">
                    <h5 className="cart-modal-item-title">{item.name}</h5>
                    <div className="cart-modal-price-row">
                      <span className="cart-modal-price">{formatVND(item.price * item.quantity)}</span>
                      {item.originalPrice && item.originalPrice > item.price && (
                        <span className="cart-modal-old-price">
                          {formatVND(item.originalPrice * item.quantity)}
                        </span>
                      )}
                    </div>

                    <div className="cart-modal-controls">
                      <div className="quantity-counter">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          className="qty-btn"
                          aria-label="Giảm 1"
                          title="Giảm 1"
                        >
                          <Minus size={13} />
                        </button>
                        <span className="qty-number">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          className="qty-btn"
                          aria-label="Tăng 1"
                          title="Tăng 1"
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="btn-remove-item"
                        aria-label={`Xóa ${item.name} khỏi giỏ`}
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
              <span>Bảo hành chính hãng 36 tháng — Đổi mới 30 ngày</span>
            </div>

            <div className="cart-subtotal-row">
              <span>Tạm tính ({totalItems} sản phẩm):</span>
              <span className="cart-subtotal-price">{formatVND(totalPrice)}</span>
            </div>

            <div className="cart-footer-buttons">
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="btn btn-outline"
              >
                Mua thêm
              </button>
              <button
                type="button"
                onClick={handleGoToCheckout}
                className="btn btn-primary btn-checkout-drawer"
              >
                <span>Xem giỏ &amp; Đặt hàng</span>
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};

export default CartModal;
