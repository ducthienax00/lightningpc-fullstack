import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Wrench,
  RotateCcw,
  ShoppingCart,
  Plus,
  Trash2,
  CheckCircle2,
  X,
  Search,
  Cpu,
  Layers,
  Server,
  Tv,
  HardDrive,
  Zap,
  Box,
  Fan,
  Monitor,
  Keyboard,
  Headphones
} from 'lucide-react';
import { useBuilder } from '../hooks/useBuilder';
import { useCart } from '../hooks/useCart';
import { BUILDER_COMPONENTS } from '../lib/constants';
import { formatVND } from '../lib/formatters';
import builderService from '../services/builderService';
import { ComponentItem } from '../types';

// Map icon string sang Lucide icon component
const ICON_MAP: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Cpu,
  Layers,
  Server,
  Tv,
  HardDrive,
  Zap,
  Box,
  Fan,
  Monitor,
  Keyboard,
  Headphones
};

const BuilderPage: React.FC = () => {
  const navigate = useNavigate();

  // === 1. STATE QUẢN LÝ DỮ LIỆU ===
  const {
    selectedComponents,
    activeSlotType,
    setActiveSlotType,
    selectComponent,
    removeComponent,
    resetBuild,
    totalBuilderPrice,
    selectedCount,
    addBuildToCart
  } = useBuilder();

  const { addToCart } = useCart();

  // State bên trong Modal chọn linh kiện
  const [modalRawList, setModalRawList] = useState<ComponentItem[]>([]); // Toàn bộ linh kiện của slot hiện tại
  const [modalLoading, setModalLoading] = useState<boolean>(false);
  const [modalSearch, setModalSearch] = useState<string>('');
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]); // Danh sách các hãng đang chọn, hỗ trợ cộng dồn

  // === 2. GỌI API (EFFECTS) ===
  // Gọi API lấy toàn bộ linh kiện của slot khi người dùng mở modal
  useEffect(() => {
    if (!activeSlotType) {
      setModalRawList([]);
      setModalSearch('');
      setSelectedBrands([]);
      return;
    }

    const fetchSlotComponents = async () => {
      try {
        setModalLoading(true);
        // Nạp toàn bộ danh sách linh kiện của slot này từ backend
        const res = await builderService.getComponentsByType(activeSlotType);
        setModalRawList(res?.data || []);
      } catch (err) {
        console.error(`Lỗi khi tải linh kiện ${activeSlotType}:`, err);
      } finally {
        setModalLoading(false);
      }
    };

    fetchSlotComponents();
  }, [activeSlotType]);

  // === 3. HÀM XỬ LÝ LOGIC (HANDLERS) ===
  // Xử lý thêm toàn bộ cấu hình vào giỏ hàng
  const handleAddAllToCart = () => {
    const success = addBuildToCart(addToCart);
    if (success) {
      navigate('/cart');
    }
  };

  // Bật/tắt chọn thương hiệu (hỗ trợ cộng dồn nhiều hãng)
  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) => {
      if (prev.includes(brand)) {
        return prev.filter((b) => b !== brand);
      } else {
        return [...prev, brand];
      }
    });
  };

  // Lấy thông tin slot đang chọn trong modal
  const currentSlotInfo = BUILDER_COMPONENTS.find((c) => c.key === activeSlotType);

  // Lấy danh sách tất cả thương hiệu có sẵn của slot hiện tại
  const availableBrands = Array.from(new Set(modalRawList.map((item) => item.brand).filter(Boolean)));

  // Danh sách linh kiện sau khi lọc theo từ khóa tìm kiếm và các thương hiệu đã chọn
  const modalList = modalRawList.filter((item) => {
    const matchSearch = modalSearch
      ? item.name.toLowerCase().includes(modalSearch.toLowerCase().trim())
      : true;
    const matchBrand =
      selectedBrands.length > 0 ? selectedBrands.includes(item.brand) : true;
    return matchSearch && matchBrand;
  });

  // === 4. RENDER GIAO DIỆN (TSX) ===
  return (
    <div className="builder-page">
      <div className="container">
        {/* Banner Header */}
        <div className="builder-header-banner">
          <div className="header-badge">
            <Wrench size={18} className="text-accent" />
            <span>CÔNG CỤ XÂY DỰNG CẤU HÌNH ĐỘC QUYỀN</span>
          </div>
          <h1>TỰ TAY XÂY DỰNG CẤU HÌNH PC CHUYÊN NGHIỆP</h1>
          <p>
            Chọn 11 nhóm linh kiện từ CPU, Card màn hình đến Tản nhiệt. Hệ thống tự động tính toán tổng ngân sách thời gian thực và cho phép thêm ngay vào giỏ hàng!
          </p>
        </div>

        {/* Thanh tóm tắt nhanh chi phí & thao tác */}
        <div className="builder-summary-sticky">
          <div className="summary-left">
            <div className="summary-stat">
              <span className="stat-title">Đã chọn:</span>
              <span className="stat-count">
                <strong>{selectedCount}</strong> / 11 linh kiện
              </span>
            </div>
            <div className="summary-stat">
              <span className="stat-title">Tổng kinh phí dự kiến:</span>
              <span className="stat-price">{formatVND(totalBuilderPrice)}</span>
            </div>
          </div>

          <div className="summary-actions">
            <button
              onClick={resetBuild}
              className="btn btn-outline btn-reset-build"
              title="Làm mới cấu hình"
            >
              <RotateCcw size={16} />
              <span>Làm mới</span>
            </button>
            <button
              onClick={handleAddAllToCart}
              className="btn btn-primary btn-add-build"
              disabled={selectedCount === 0}
            >
              <ShoppingCart size={18} />
              <span>Thêm {selectedCount > 0 ? `(${selectedCount})` : ''} Vào Giỏ Hàng</span>
            </button>
          </div>
        </div>

        {/* Danh sách 11 khe cắm linh kiện */}
        <div className="builder-slots-list">
          {BUILDER_COMPONENTS.map((slot) => {
            const IconComponent = ICON_MAP[slot.icon] || Cpu;
            const chosenItem = selectedComponents[slot.key];

            return (
              <div
                key={slot.key}
                className={`builder-slot-row ${chosenItem ? 'slot-filled' : 'slot-empty'}`}
              >
                {/* Cột trái: Thông tin slot */}
                <div className="slot-meta">
                  <div className="slot-icon-box">
                    <IconComponent size={22} />
                  </div>
                  <div className="slot-name-group">
                    <h4 className="slot-name">{slot.label}</h4>
                    <span className={`slot-badge ${slot.required ? 'badge-req' : 'badge-opt'}`}>
                      {slot.required ? 'Bắt buộc' : 'Tùy chọn'}
                    </span>
                  </div>
                </div>

                {/* Cột giữa: Linh kiện đã chọn (nếu có) */}
                <div className="slot-content">
                  {chosenItem ? (
                    <div className="slot-chosen-card">
                      <img
                        src={chosenItem.image}
                        alt={chosenItem.name}
                        className="slot-chosen-img"
                      />
                      <div className="slot-chosen-details">
                        <span className="slot-chosen-brand">{chosenItem.brand}</span>
                        <h5 className="slot-chosen-title">{chosenItem.name}</h5>
                      </div>
                      <div className="slot-chosen-price">
                        {formatVND(chosenItem.price)}
                      </div>
                    </div>
                  ) : (
                    <div className="slot-placeholder">
                      <span>Chưa chọn linh kiện cho mục này</span>
                    </div>
                  )}
                </div>

                {/* Cột phải: Nút thao tác */}
                <div className="slot-action-col">
                  {chosenItem ? (
                    <div className="slot-action-btn-group">
                      <button
                        onClick={() => setActiveSlotType(slot.key)}
                        className="btn btn-sm btn-outline"
                        title="Đổi linh kiện khác"
                      >
                        Thay đổi
                      </button>
                      <button
                        onClick={() => removeComponent(slot.key)}
                        className="btn btn-sm btn-delete-slot"
                        title="Xóa linh kiện này"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setActiveSlotType(slot.key)}
                      className="btn btn-sm btn-primary btn-select-part"
                    >
                      <Plus size={16} />
                      <span>Chọn linh kiện</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Action Bar */}
        <div className="builder-bottom-bar">
          <div className="bottom-total-group">
            <span>Tổng cộng 11 nhóm linh kiện:</span>
            <span className="bottom-total-price">{formatVND(totalBuilderPrice)}</span>
          </div>
          <div className="bottom-btn-group">
            <button onClick={resetBuild} className="btn btn-outline">
              <RotateCcw size={16} /> Làm mới cấu hình
            </button>
            <button
              onClick={handleAddAllToCart}
              className="btn btn-primary btn-lg"
              disabled={selectedCount === 0}
            >
              <ShoppingCart size={18} />
              <span>Thêm cả dàn vào giỏ hàng</span>
            </button>
          </div>
        </div>
      </div>

      {/* MODAL POPUP CHỌN LINH KIỆN CHO SLOT */}
      {activeSlotType && (
        <div className="modal-backdrop" onClick={() => setActiveSlotType(null)}>
          <div className="modal-container" onClick={(e) => e.stopPropagation()}>
            {/* Modal Header */}
            <div className="modal-header">
              <div className="modal-title-group">
                <h3>Chọn linh kiện: {currentSlotInfo?.label}</h3>
                <span className="modal-subtitle">Kho linh kiện chính hãng 100% bảo hành đổi mới</span>
              </div>
              <button
                onClick={() => setActiveSlotType(null)}
                className="modal-close-btn"
                title="Đóng modal"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Filter Toolbar */}
            <div className="modal-toolbar">
              <div className="modal-search-box">
                <Search size={16} className="modal-search-icon" />
                <input
                  type="text"
                  placeholder={`Tìm ${currentSlotInfo?.label}...`}
                  value={modalSearch}
                  onChange={(e) => setModalSearch(e.target.value)}
                />
              </div>

              {availableBrands.length > 0 && (
                <div className="modal-brand-filter-row">
                  <span className="brand-filter-title">Hãng sản xuất:</span>
                  <div className="modal-brand-chips">
                    {availableBrands.map((b) => {
                      const isSelected = selectedBrands.includes(b);
                      return (
                        <button
                          key={b}
                          type="button"
                          onClick={() => toggleBrand(b)}
                          className={`brand-chip ${isSelected ? 'active-chip' : ''}`}
                        >
                          <span>{b}</span>
                          {isSelected && (
                            <span
                              className="chip-remove-x"
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleBrand(b);
                              }}
                              title={`Bỏ chọn ${b}`}
                            >
                              <X size={12} />
                            </span>
                          )}
                        </button>
                      );
                    })}

                    {selectedBrands.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setSelectedBrands([])}
                        className="btn-clear-brands"
                        title="Bỏ lọc tất cả các hãng"
                      >
                        Bỏ lọc tất cả ({selectedBrands.length})
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Items List */}
            <div className="modal-body">
              {modalLoading ? (
                <div className="loading-spinner">Đang nạp danh sách linh kiện...</div>
              ) : modalList.length === 0 ? (
                <div className="empty-results-box">
                  <p>Không tìm thấy linh kiện nào phù hợp với bộ lọc!</p>
                </div>
              ) : (
                <div className="modal-component-grid">
                  {modalList.map((item) => {
                    const isCurrentSelected =
                      selectedComponents[activeSlotType]?.id === item.id;

                    return (
                      <div
                        key={item.id}
                        className={`modal-comp-card ${isCurrentSelected ? 'selected-comp' : ''}`}
                      >
                        <img src={item.image} alt={item.name} className="modal-comp-img" />
                        <div className="modal-comp-info">
                          <span className="modal-comp-brand">{item.brand}</span>
                          <h5 className="modal-comp-name">{item.name}</h5>
                          <div className="modal-comp-price">{formatVND(item.price)}</div>
                        </div>

                        <button
                          onClick={() => selectComponent(activeSlotType, item)}
                          className={`btn btn-sm ${isCurrentSelected ? 'btn-accent' : 'btn-primary'}`}
                        >
                          {isCurrentSelected ? (
                            <>
                              <CheckCircle2 size={16} /> Đang chọn
                            </>
                          ) : (
                            'Chọn linh kiện này'
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BuilderPage;
