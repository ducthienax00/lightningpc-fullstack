import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Eye, Cpu, Zap } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { formatVND } from '../../lib/formatters';
import { Product } from '../../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  // === 1. STATE QUẢN LÝ DỮ LIỆU ===
  const { addToCart, setIsCartOpen } = useCart();

  if (!product) return null;

  // Tính phần trăm giảm giá nếu có
  const discountPercent =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : (product.discount || 0);

  // Lấy thông số từ specs hoặc trực tiếp từ product
  const cpu = product.specs?.cpu || (product as any).cpu;
  const vga = product.specs?.gpu || (product as any).vga;

  // === 2. GỌI API (EFFECTS) ===
  // Không có

  // === 3. HÀM XỬ LÝ LOGIC (HANDLERS) ===
  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    setIsCartOpen(true);
  };

  // === 4. RENDER GIAO DIỆN (TSX) ===
  return (
    <div className="product-card">
      {/* Badges */}
      <div className="product-badges">
        {discountPercent > 0 && (
          <span className="badge badge-sale">-{discountPercent}%</span>
        )}
        {(product.badge || (product as any).isSale) && (
          <span className="badge badge-hot">{product.badge || 'HOT SALE'}</span>
        )}
      </div>

      {/* Image with quick view link */}
      <Link to={`/product/${product.id}`} className="product-img-wrapper">
        <img
          src={product.image || 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=500'}
          alt={product.name}
          className="product-img"
          loading="lazy"
        />
        <div className="product-overlay">
          <span className="quick-view-text">
            <Eye size={16} /> Xem chi tiết
          </span>
        </div>
      </Link>

      {/* Product Information */}
      <div className="product-body">
        <div className="product-meta">
          <span className="product-category">{product.category === 'pc' ? 'PC Gaming' : product.category === 'laptop' ? 'Laptop Gaming' : product.category}</span>
          <span className="product-brand">{product.brand}</span>
        </div>

        <Link to={`/product/${product.id}`} className="product-title" title={product.name}>
          {product.name}
        </Link>

        {/* Specs Highlights */}
        {(cpu || vga) && (
          <div className="product-specs-list">
            {cpu && (
              <span className="spec-tag" title="CPU">
                <Cpu size={12} /> {cpu}
              </span>
            )}
            {vga && (
              <span className="spec-tag" title="VGA">
                <Zap size={12} /> {vga}
              </span>
            )}
          </div>
        )}

        {/* Pricing */}
        <div className="product-price-section">
          <div className="product-current-price">{formatVND(product.price)}</div>
          {product.originalPrice > product.price && (
            <div className="product-old-price">{formatVND(product.originalPrice)}</div>
          )}
        </div>

        {/* Action Button */}
        <button
          onClick={handleAddToCart}
          className="btn btn-add-cart"
          title="Thêm vào giỏ hàng"
        >
          <ShoppingCart size={16} />
          <span>Thêm Vào Giỏ</span>
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
