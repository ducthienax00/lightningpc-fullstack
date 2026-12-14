import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Eye, Cpu, Zap } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { formatVND } from '../../lib/formatters';
import { Product } from '../../types';

type ProductCardData = Product & {
  isSale?: boolean;
  cpu?: string;
  vga?: string;
};

interface ProductCardProps {
  product: ProductCardData;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, setIsCartOpen } = useCart();

  if (!product) return null;

  const discountPercent =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : product.discount || 0;

  const cpu = product.specs?.cpu || product.cpu;
  const vga = product.specs?.gpu || product.vga;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    setIsCartOpen(true);
  };

  return (
    <article className="product-card">
      {/* Badges */}
      <div className="product-badges">
        {discountPercent > 0 && (
          <span className="badge badge-sale">-{discountPercent}%</span>
        )}
        {(product.badge || product.isSale) && (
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
        <div className="product-overlay" aria-hidden="true">
          <span className="quick-view-text">
            <Eye size={15} />
            <span>Xem chi tiết</span>
          </span>
        </div>
      </Link>

      {/* Product Information */}
      <div className="product-body">
        <div className="product-meta">
          <span className="product-category">
            {product.category === 'pc'
              ? 'PC Gaming'
              : product.category === 'laptop'
              ? 'Laptop Gaming'
              : product.category}
          </span>
          <span className="product-brand">{product.brand}</span>
        </div>

        <Link to={`/product/${product.id}`} className="product-title" title={product.name}>
          {product.name}
        </Link>

        {(cpu || vga) && (
          <div className="product-specs-list">
            {cpu && (
              <span className="spec-tag" title={`CPU: ${cpu}`}>
                <Cpu size={12} />
                <span>{cpu}</span>
              </span>
            )}
            {vga && (
              <span className="spec-tag" title={`VGA: ${vga}`}>
                <Zap size={12} />
                <span>{vga}</span>
              </span>
            )}
          </div>
        )}

        <div className="product-price-section">
          <div className="product-current-price">{formatVND(product.price)}</div>
          {product.originalPrice > product.price && (
            <div className="product-old-price">{formatVND(product.originalPrice)}</div>
          )}
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          className="btn-add-cart"
          title="Thêm vào giỏ hàng"
        >
          <ShoppingCart size={16} />
          <span>Thêm Vào Giỏ</span>
        </button>
      </div>
    </article>
  );
};

export default ProductCard;
