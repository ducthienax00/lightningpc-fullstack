import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ShoppingCart,
  ShieldCheck,
  Truck,
  RotateCcw,
  ArrowLeft,
  Star,
  Plus,
  Minus,
  CheckCircle2,
  Cpu,
  Zap,
  Server,
  HardDrive,
  Monitor
} from 'lucide-react';
import productService from '../services/productService';
import { useCart } from '../hooks/useCart';
import { formatVND } from '../lib/formatters';
import ProductCard from '../components/product/ProductCard';
import { Product } from '../types';

type ProductExtended = Product & {
  rating?: string | number;
  cpu?: string;
  vga?: string;
  ram?: string;
  storage?: string;
  screen?: string;
};

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart, setIsCartOpen } = useCart();

  const [product, setProduct] = useState<ProductExtended | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [quantity, setQuantity] = useState<number>(1);
  const [addedNotice, setAddedNotice] = useState<boolean>(false);

  useEffect(() => {
    const fetchDetail = async () => {
      if (!id) return;
      try {
        setLoading(true);
        setAddedNotice(false);
        const res = await productService.getProductById(id);
        const currentProduct = res?.data as ProductExtended;
        setProduct(currentProduct);

        if (currentProduct) {
          const listRes =
            currentProduct.category === 'pc' || currentProduct.category === 'PC'
              ? await productService.getPcs()
              : await productService.getLaptops();
          const filtered = (listRes?.data || [])
            .filter((item) => item.id !== currentProduct.id)
            .slice(0, 4);
          setRelatedProducts(filtered);
        }
      } catch (err) {
        console.error('Lỗi khi tải chi tiết sản phẩm:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
    window.scrollTo(0, 0);
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product, quantity);
    setAddedNotice(true);
    setTimeout(() => setAddedNotice(false), 3000);
  };

  const handleBuyNow = () => {
    if (!product) return;
    addToCart(product, quantity);
    setIsCartOpen(true);
  };

  if (loading) {
    return (
      <div className="container page-state-container">
        <div className="loading-spinner">Đang nạp chi tiết sản phẩm...</div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container page-state-container">
        <h2 className="page-state-title">Không tìm thấy sản phẩm này!</h2>
        <p className="page-state-desc">
          Sản phẩm có thể đã dừng kinh doanh hoặc liên kết không chính xác.
        </p>
        <Link to="/" className="btn btn-primary">
          Quay lại trang chủ
        </Link>
      </div>
    );
  }

  const discountPercent =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : product.discount || 0;

  const cpu = product.specs?.cpu || product.cpu;
  const vga = product.specs?.gpu || product.vga;
  const ram = product.specs?.ram || product.ram;
  const storage = product.specs?.storage || product.storage;
  const screen = product.specs?.screen || product.screen;

  return (
    <div className="product-detail-page">
      <div className="container">
        {/* Breadcrumbs & Back Button */}
        <nav className="detail-breadcrumb" aria-label="Breadcrumb">
          <button type="button" onClick={() => navigate(-1)} className="btn-back">
            <ArrowLeft size={15} />
            <span>Quay lại</span>
          </button>
          <span className="bc-sep" aria-hidden="true">/</span>
          <Link to="/">Trang chủ</Link>
          <span className="bc-sep" aria-hidden="true">/</span>
          <Link to={product.category === 'pc' || product.category === 'PC' ? '/pc' : '/laptop'}>
            {product.category === 'pc' || product.category === 'PC' ? 'PC Gaming' : 'Laptop'}
          </Link>
          <span className="bc-sep" aria-hidden="true">/</span>
          <span className="bc-current">{product.name}</span>
        </nav>

        {/* Main Product Layout */}
        <div className="detail-main-layout">
          {/* Gallery Column */}
          <div className="detail-gallery">
            <div className="detail-image-wrapper">
              <img src={product.image} alt={product.name} className="detail-main-image" />
              {discountPercent > 0 && (
                <span className="badge badge-sale detail-badge">Tiết kiệm {discountPercent}%</span>
              )}
            </div>

            <div className="detail-commitments">
              <div className="commit-item">
                <ShieldCheck size={20} className="text-accent" />
                <span>Bảo hành chính hãng 36 tháng tận tâm</span>
              </div>
              <div className="commit-item">
                <Truck size={20} className="text-accent" />
                <span>Miễn phí giao hàng toàn quốc — Đồng kiểm khi nhận</span>
              </div>
              <div className="commit-item">
                <RotateCcw size={20} className="text-accent" />
                <span>Đổi mới 1:1 trong 30 ngày đầu nếu lỗi phần cứng</span>
              </div>
            </div>
          </div>

          {/* Info Column */}
          <div className="detail-info-col">
            <div className="detail-brand-badge">{product.brand}</div>
            <h1 className="detail-title">{product.name}</h1>

            <div className="detail-rating-row">
              <div className="stars-group">
                <Star size={16} fill="#f59e0b" color="#f59e0b" />
                <span className="rating-score">{product.rating || '5.0'}</span>
              </div>
              <span className="dot-sep" aria-hidden="true">•</span>
              <span className="category-label">Danh mục: {product.category.toUpperCase()}</span>
              <span className="dot-sep" aria-hidden="true">•</span>
              <span className="stock-status">Còn hàng sẵn tại Showroom</span>
            </div>

            <div className="detail-pricing-box">
              <div className="detail-price">{formatVND(product.price)}</div>
              {product.originalPrice > product.price && (
                <div className="detail-old-price">{formatVND(product.originalPrice)}</div>
              )}
            </div>

            <div className="detail-specs-box">
              <h3>Thông số kỹ thuật chi tiết:</h3>
              <ul className="detail-specs-list">
                {cpu && (
                  <li>
                    <Cpu size={16} className="text-accent" />
                    <strong>Bộ vi xử lý (CPU):</strong>
                    <span>{cpu}</span>
                  </li>
                )}
                {vga && (
                  <li>
                    <Zap size={16} className="text-accent" />
                    <strong>Card đồ họa (VGA):</strong>
                    <span>{vga}</span>
                  </li>
                )}
                {ram && (
                  <li>
                    <Server size={16} className="text-accent" />
                    <strong>Bộ nhớ RAM:</strong>
                    <span>{ram}</span>
                  </li>
                )}
                {storage && (
                  <li>
                    <HardDrive size={16} className="text-accent" />
                    <strong>Ổ cứng lưu trữ:</strong>
                    <span>{storage}</span>
                  </li>
                )}
                {screen && (
                  <li>
                    <Monitor size={16} className="text-accent" />
                    <strong>Màn hình hiển thị:</strong>
                    <span>{screen}</span>
                  </li>
                )}
              </ul>
            </div>

            {/* Quantity Selector & Purchase Buttons */}
            <div className="detail-actions-section">
              <div className="detail-actions-top">
                <div className="quantity-select-group">
                  <span className="qty-label">Số lượng:</span>
                  <div className="quantity-counter">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="qty-btn"
                      aria-label="Giảm số lượng"
                      title="Giảm 1"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="qty-number">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      className="qty-btn"
                      aria-label="Tăng số lượng"
                      title="Tăng 1"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>

                <div className="detail-btn-row">
                  <button type="button" onClick={handleAddToCart} className="btn btn-outline btn-lg">
                    <ShoppingCart size={18} />
                    <span>Thêm Vào Giỏ</span>
                  </button>
                  <button type="button" onClick={handleBuyNow} className="btn btn-primary btn-lg">
                    <span>Mua Ngay (Giao Tận Nơi)</span>
                  </button>
                </div>
              </div>

              {addedNotice && (
                <div className="add-success-alert" role="status">
                  <CheckCircle2 size={18} />
                  <span>Đã thêm sản phẩm vào giỏ hàng thành công!</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="detail-related-section">
            <h3 className="related-heading">Sản phẩm cùng phân khúc bạn có thể thích</h3>
            <div className="product-grid">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetailPage;
