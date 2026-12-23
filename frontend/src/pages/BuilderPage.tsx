import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Wrench,
  RotateCcw,
  ShoppingCart,
  Plus,
  Trash2,
  CheckCircle2,
  AlertTriangle,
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
  Headphones,
  Bookmark
} from 'lucide-react';
import { useBuilder } from '../hooks/useBuilder';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import { BUILDER_COMPONENTS, BuilderComponentConfig } from '../lib/constants';
import { formatVND } from '../lib/formatters';
import builderService, { SavedBuildItem } from '../services/builderService';
import { ComponentItem } from '../types';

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

interface CompatibilityReport {
  issues: string[];
  estimatedTdp: number;
  recommendedPsuWatts: number;
}

function detectCpuPlatform(cpu: ComponentItem): { vendor: 'intel' | 'amd' | null; socket: string | null; ramGen: 'DDR4' | 'DDR5' | null } {
  // Ưu tiên đọc thông số chuẩn hóa từ MongoDB trước, chỉ suy luận từ tên nếu thiếu specs
  if (cpu.specs?.socket || cpu.specs?.vendor || cpu.specs?.ramType) {
    const vendor =
      cpu.specs.vendor === 'intel' || cpu.specs.vendor === 'amd' ? cpu.specs.vendor : null;
    const ramGen =
      cpu.specs.ramType === 'DDR4' || cpu.specs.ramType === 'DDR5' ? cpu.specs.ramType : null;
    if (vendor && cpu.specs.socket) {
      return { vendor, socket: cpu.specs.socket, ramGen };
    }
  }

  const text = `${cpu.name} ${cpu.brand} ${JSON.stringify(cpu.specs || {})}`.toUpperCase();
  if (text.includes('LGA1851') || text.includes('CORE ULTRA')) {
    return { vendor: 'intel', socket: 'LGA1851', ramGen: 'DDR5' };
  }
  if (text.includes('LGA1700') || /I[3579]-1[234]\d{2}/.test(text)) {
    return { vendor: 'intel', socket: 'LGA1700', ramGen: null };
  }
  if (text.includes('AM5') || /RYZEN\s+[579]\s+[789]\d{3}/.test(text)) {
    return { vendor: 'amd', socket: 'AM5', ramGen: 'DDR5' };
  }
  if (text.includes('AM4') || /RYZEN\s+[3579]\s+[345]\d{3}/.test(text)) {
    return { vendor: 'amd', socket: 'AM4', ramGen: 'DDR4' };
  }
  if (text.includes('INTEL') || text.includes('CORE')) {
    return { vendor: 'intel', socket: null, ramGen: null };
  }
  if (text.includes('AMD') || text.includes('RYZEN')) {
    return { vendor: 'amd', socket: null, ramGen: null };
  }
  return { vendor: null, socket: null, ramGen: null };
}

function detectBoardPlatform(board: ComponentItem): { vendor: 'intel' | 'amd' | null; socket: string | null; ramGen: 'DDR4' | 'DDR5' | null } {
  // Ưu tiên đọc thông số chuẩn hóa từ MongoDB trước
  if (board.specs?.socket && (board.specs?.vendor === 'intel' || board.specs?.vendor === 'amd')) {
    const ramGen =
      board.specs.ramType === 'DDR4' || board.specs.ramType === 'DDR5' ? board.specs.ramType : null;
    return {
      vendor: board.specs.vendor,
      socket: board.specs.socket,
      ramGen
    };
  }

  const text = `${board.name} ${board.brand} ${JSON.stringify(board.specs || {})}`.toUpperCase();
  const ramGen: 'DDR4' | 'DDR5' | null = text.includes('DDR5')
    ? 'DDR5'
    : text.includes('DDR4') || text.includes('D4')
    ? 'DDR4'
    : null;

  if (text.includes('LGA1851') || text.includes('Z890') || text.includes('B860')) {
    return { vendor: 'intel', socket: 'LGA1851', ramGen: ramGen || 'DDR5' };
  }
  if (text.includes('LGA1700') || text.includes('Z790') || text.includes('B760') || text.includes('H610') || text.includes('Z690') || text.includes('B660')) {
    return { vendor: 'intel', socket: 'LGA1700', ramGen };
  }
  if (text.includes('AM5') || text.includes('X870') || text.includes('B850') || text.includes('X670') || text.includes('B650') || text.includes('A620')) {
    return { vendor: 'amd', socket: 'AM5', ramGen: ramGen || 'DDR5' };
  }
  if (text.includes('AM4') || text.includes('B550') || text.includes('X570') || text.includes('B450') || text.includes('A520')) {
    return { vendor: 'amd', socket: 'AM4', ramGen: ramGen || 'DDR4' };
  }
  return { vendor: null, socket: null, ramGen };
}

function estimateComponentTdp(selected: Record<string, ComponentItem | null>): CompatibilityReport {
  const issues: string[] = [];
  const cpu = selected.cpu;
  const board = selected.mainboard;
  const ram = selected.ram;
  const vga = selected.vga;
  const psu = selected.psu;

  // 1. CPU vs Mainboard Socket Validation
  if (cpu && board) {
    const cpuInfo = detectCpuPlatform(cpu);
    const boardInfo = detectBoardPlatform(board);
    if (cpuInfo.vendor && boardInfo.vendor && cpuInfo.vendor !== boardInfo.vendor) {
      issues.push(
        `Không tương thích nền tảng: CPU ${cpuInfo.vendor.toUpperCase()} không lắp được trên Mainboard chipset ${boardInfo.socket || boardInfo.vendor.toUpperCase()}.`
      );
    } else if (cpuInfo.socket && boardInfo.socket && cpuInfo.socket !== boardInfo.socket) {
      issues.push(
        `Lệch chuẩn Socket: CPU dùng ${cpuInfo.socket} nhưng Mainboard hỗ trợ ${boardInfo.socket}.`
      );
    }
  }

  // 2. RAM Generation (DDR4 vs DDR5) Validation
  if (ram) {
    const ramFromSpecs =
      ram.specs?.ramType === 'DDR4' || ram.specs?.ramType === 'DDR5' ? ram.specs.ramType : null;
    const ramText = `${ram.name} ${JSON.stringify(ram.specs || {})}`.toUpperCase();
    const selectedRamGen: 'DDR4' | 'DDR5' | null =
      ramFromSpecs ||
      (ramText.includes('DDR5') ? 'DDR5' : ramText.includes('DDR4') ? 'DDR4' : null);

    if (selectedRamGen && board) {
      const boardInfo = detectBoardPlatform(board);
      if (boardInfo.ramGen && boardInfo.ramGen !== selectedRamGen) {
        issues.push(
          `Lệch chuẩn RAM: Mainboard hỗ trợ ${boardInfo.ramGen} nhưng bạn đang chọn thanh RAM ${selectedRamGen}.`
        );
      }
    } else if (selectedRamGen && cpu) {
      const cpuInfo = detectCpuPlatform(cpu);
      if (cpuInfo.ramGen && cpuInfo.ramGen !== selectedRamGen) {
        issues.push(
          `Lệch chuẩn RAM: Dòng CPU (${cpuInfo.socket || cpu.brand}) yêu cầu ${cpuInfo.ramGen} nhưng RAM đang chọn là ${selectedRamGen}.`
        );
      }
    }
  }

  // 3. TDP & Recommended PSU Wattage Calculation
  let tdp = 0;
  const hasCoreParts = Boolean(cpu || vga || board || ram || selected.storage);
  if (hasCoreParts) {
    tdp += 65; // Base system (fans, NVMe, motherboard, peripherals)
  }

  if (cpu) {
    if (typeof cpu.specs?.tdp === 'number' && cpu.specs.tdp > 0) {
      tdp += cpu.specs.tdp;
    } else {
      const cText = cpu.name.toUpperCase();
      if (/I9|ULTRA\s*9|RYZEN\s*9/.test(cText)) tdp += 210;
      else if (/I7|ULTRA\s*7|RYZEN\s*7/.test(cText)) tdp += 145;
      else if (/I5|ULTRA\s*5|RYZEN\s*5/.test(cText)) tdp += 105;
      else tdp += 65;
    }
  }

  if (vga) {
    if (typeof vga.specs?.tdp === 'number' && vga.specs.tdp > 0) {
      tdp += vga.specs.tdp;
    } else {
      const vText = vga.name.toUpperCase();
      if (/4090|5090/.test(vText)) tdp += 450;
      else if (/4080|5080|7900\s*XTX/.test(vText)) tdp += 320;
      else if (/4070\s*TI|7900\s*XT|7800\s*XT/.test(vText)) tdp += 275;
      else if (/4070|7700\s*XT|3080/.test(vText)) tdp += 220;
      else if (/4060\s*TI|6700|7600/.test(vText)) tdp += 165;
      else if (/4060|3060|6600|A750|A770/.test(vText)) tdp += 130;
      else tdp += 100;
    }
  }

  const recommendedPsuWatts = tdp > 0 ? Math.max(450, Math.ceil((tdp * 1.35) / 50) * 50) : 0;

  if (psu && recommendedPsuWatts > 0) {
    let psuWatts = typeof psu.specs?.wattage === 'number' ? psu.specs.wattage : 0;
    if (!psuWatts) {
      const matchWatts = `${psu.name} ${JSON.stringify(psu.specs || {})}`.match(/(\d{3,4})\s*W/i);
      if (matchWatts) psuWatts = Number(matchWatts[1]);
    }
    if (psuWatts > 0 && psuWatts < recommendedPsuWatts) {
      issues.push(
        `Công suất nguồn thấp: Nguồn đang chọn (${psuWatts}W) thấp hơn mức khuyến nghị ${recommendedPsuWatts}W cho cấu hình này.`
      );
    }
  }

  return { issues, estimatedTdp: tdp, recommendedPsuWatts };
}

const BuilderPage: React.FC = () => {
  const navigate = useNavigate();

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
  const { isAuthenticated } = useAuth();

  const [builderSlots, setBuilderSlots] = useState<BuilderComponentConfig[]>(BUILDER_COMPONENTS);
  const [serverCompatReport, setServerCompatReport] = useState<CompatibilityReport | null>(null);
  const [savedBuilds, setSavedBuilds] = useState<SavedBuildItem[]>([]);
  const [savingBuild, setSavingBuild] = useState<boolean>(false);

  const [modalRawList, setModalRawList] = useState<ComponentItem[]>([]);
  const [modalLoading, setModalLoading] = useState<boolean>(false);
  const [modalSearch, setModalSearch] = useState<string>('');
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);

  // Nạp danh mục slot từ MongoDB AppConfig
  useEffect(() => {
    builderService
      .getStoreConfig()
      .then((res) => {
        if (res?.data?.builderSlots?.length) {
          setBuilderSlots(res.data.builderSlots);
        }
      })
      .catch(() => {
        // Giữ nguyên BUILDER_COMPONENTS mặc định nếu chưa có mạng
      });
  }, []);

  // Nạp danh sách cấu hình đã lưu khi người dùng đã đăng nhập
  useEffect(() => {
    if (!isAuthenticated) {
      setSavedBuilds([]);
      return;
    }
    builderService
      .getSavedBuilds()
      .then((res) => setSavedBuilds(res?.data || []))
      .catch(() => setSavedBuilds([]));
  }, [isAuthenticated]);

  // Đồng bộ kiểm tra tương thích từ Backend API (POST /api/builder/validate)
  useEffect(() => {
    const payload: Record<string, string | null> = {};
    let hasAny = false;
    Object.entries(selectedComponents).forEach(([slot, item]) => {
      payload[slot] = item?.id || null;
      if (item?.id) hasAny = true;
    });

    if (!hasAny) {
      setServerCompatReport(null);
      return;
    }

    let cancelled = false;
    builderService
      .validateBuild(payload)
      .then((res) => {
        if (!cancelled && res?.data) {
          setServerCompatReport({
            issues: res.data.issues,
            estimatedTdp: res.data.estimatedTdp,
            recommendedPsuWatts: res.data.recommendedPsuWatts
          });
        }
      })
      .catch(() => {
        // Dự phòng dùng kết quả tính cục bộ nếu API tạm gián đoạn
      });

    return () => {
      cancelled = true;
    };
  }, [selectedComponents]);

  useEffect(() => {
    if (!activeSlotType) {
      setModalRawList([]);
      setModalSearch('');
      setSelectedBrands([]);
      return;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveSlotType(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    const fetchSlotComponents = async () => {
      try {
        setModalLoading(true);
        const res = await builderService.getComponentsByType(activeSlotType);
        setModalRawList(res?.data || []);
      } catch (err) {
        console.error(`Lỗi khi tải linh kiện ${activeSlotType}:`, err);
      } finally {
        setModalLoading(false);
      }
    };

    fetchSlotComponents();

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeSlotType, setActiveSlotType]);

  const localCompatReport = useMemo(
    () => estimateComponentTdp(selectedComponents),
    [selectedComponents]
  );

  const compatReport = serverCompatReport || localCompatReport;

  const handleSaveBuild = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    const buildName = window.prompt('Đặt tên cho cấu hình PC này (VD: PC Gaming 2K 30 triệu):');
    if (!buildName || !buildName.trim()) return;

    const payload: Record<string, string | null> = {};
    Object.entries(selectedComponents).forEach(([slot, item]) => {
      payload[slot] = item?.id || null;
    });

    try {
      setSavingBuild(true);
      const res = await builderService.createSavedBuild({ name: buildName.trim(), components: payload });
      if (res?.data) {
        setSavedBuilds((prev) => [res.data, ...prev]);
        alert('Đã lưu cấu hình PC vào tài khoản của bạn!');
      }
    } catch (err: any) {
      alert(err?.message || 'Không thể lưu cấu hình lúc này.');
    } finally {
      setSavingBuild(false);
    }
  };

  const handleAddAllToCart = () => {
    const success = addBuildToCart(addToCart);
    if (success) {
      navigate('/cart');
    }
  };

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const currentSlotInfo = builderSlots.find((c) => c.key === activeSlotType);
  const availableBrands = Array.from(new Set(modalRawList.map((item) => item.brand).filter(Boolean)));

  const modalList = modalRawList.filter((item) => {
    const matchSearch = modalSearch
      ? item.name.toLowerCase().includes(modalSearch.toLowerCase().trim())
      : true;
    const matchBrand =
      selectedBrands.length > 0 ? selectedBrands.includes(item.brand) : true;
    return matchSearch && matchBrand;
  });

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
            Chọn 11 nhóm linh kiện từ CPU, Mainboard, RAM đến Card đồ họa. Hệ thống tự động kiểm tra tương thích Socket, chuẩn RAM DDR4/DDR5, ước tính công suất nguồn (PSU) và tổng hợp chi phí theo thời gian thực!
          </p>
        </div>

        {/* Sticky Summary Bar */}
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
              type="button"
              onClick={handleSaveBuild}
              className="btn btn-outline"
              disabled={selectedCount === 0 || savingBuild}
              title={isAuthenticated ? 'Lưu cấu hình vào tài khoản' : 'Đăng nhập để lưu cấu hình'}
            >
              <Bookmark size={16} />
              <span>{savingBuild ? 'Đang lưu...' : `Lưu cấu hình${savedBuilds.length > 0 ? ` (${savedBuilds.length})` : ''}`}</span>
            </button>
            <button
              type="button"
              onClick={resetBuild}
              className="btn btn-outline"
              title="Làm mới cấu hình"
            >
              <RotateCcw size={16} />
              <span>Làm mới</span>
            </button>
            <button
              type="button"
              onClick={handleAddAllToCart}
              className="btn btn-primary"
              disabled={selectedCount === 0}
            >
              <ShoppingCart size={18} />
              <span>Thêm {selectedCount > 0 ? `(${selectedCount})` : ''} Vào Giỏ Hàng</span>
            </button>
          </div>
        </div>

        {/* Hardware Compatibility & PSU Advisor */}
        {selectedCount > 0 && (
          <div className="builder-compat-bar" role="status" aria-live="polite">
            <div className="compat-bar-header">
              {compatReport.issues.length === 0 ? (
                <span className="compat-status-pill ok">
                  <CheckCircle2 size={16} />
                  <span>Kiểm tra tương thích: Các linh kiện đang chọn tương thích tốt</span>
                </span>
              ) : (
                <span className="compat-status-pill warn">
                  <AlertTriangle size={16} />
                  <span>Phát hiện {compatReport.issues.length} lưu ý tương thích phần cứng</span>
                </span>
              )}

              {compatReport.estimatedTdp > 0 && (
                <div className="compat-wattage-group">
                  <span>Công suất tiêu thụ ước tính (TDP):</span>
                  <span className="compat-wattage-badge">
                    <Zap size={14} className="text-accent" />
                    <span>~{compatReport.estimatedTdp}W</span>
                  </span>
                  <span>Nguồn PSU khuyến nghị:</span>
                  <span className="compat-wattage-badge">
                    <span>&ge; {compatReport.recommendedPsuWatts}W</span>
                  </span>
                </div>
              )}
            </div>

            {compatReport.issues.length > 0 && (
              <ul className="compat-issues-list">
                {compatReport.issues.map((issue, idx) => (
                  <li key={idx} className="compat-issue-item">
                    <AlertTriangle size={14} />
                    <span>{issue}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* 11 Component Slots */}
        <div className="builder-slots-list">
          {builderSlots.map((slot) => {
            const IconComponent = ICON_MAP[slot.icon] || Cpu;
            const chosenItem = selectedComponents[slot.key];

            return (
              <div
                key={slot.key}
                className={`builder-slot-row ${chosenItem ? 'slot-filled' : 'slot-empty'}`}
                onClick={!chosenItem ? () => setActiveSlotType(slot.key) : undefined}
              >
                <div className="slot-meta">
                  <div className="slot-icon-box" aria-hidden="true">
                    <IconComponent size={22} />
                  </div>
                  <div className="slot-name-group">
                    <h4 className="slot-name">{slot.label}</h4>
                    <span className={`slot-badge ${slot.required ? 'badge-req' : 'badge-opt'}`}>
                      {slot.required ? 'Bắt buộc' : 'Tùy chọn'}
                    </span>
                  </div>
                </div>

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
                      <div className="slot-chosen-price">{formatVND(chosenItem.price)}</div>
                    </div>
                  ) : (
                    <div className="slot-placeholder">
                      <span>Chưa chọn linh kiện cho mục này — Bấm để chọn</span>
                    </div>
                  )}
                </div>

                <div className="slot-action-col" onClick={(e) => e.stopPropagation()}>
                  {chosenItem ? (
                    <div className="slot-action-btn-group">
                      <button
                        type="button"
                        onClick={() => setActiveSlotType(slot.key)}
                        className="btn btn-sm btn-outline"
                        title="Đổi linh kiện khác"
                      >
                        Thay đổi
                      </button>
                      <button
                        type="button"
                        onClick={() => removeComponent(slot.key)}
                        className="btn-delete-slot"
                        aria-label={`Xóa ${slot.label}`}
                        title="Xóa linh kiện này"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveSlotType(slot.key)}
                      className="btn btn-sm btn-primary"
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
            <button type="button" onClick={resetBuild} className="btn btn-outline">
              <RotateCcw size={16} />
              <span>Làm mới cấu hình</span>
            </button>
            <button
              type="button"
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

      {/* MODAL POPUP CHỌN LINH KIỆN */}
      {activeSlotType && (
        <div
          className="modal-backdrop"
          onClick={() => setActiveSlotType(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Chọn linh kiện ${currentSlotInfo?.label || ''}`}
        >
          <div className="modal-container" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title-group">
                <h3>Chọn linh kiện: {currentSlotInfo?.label}</h3>
                <span className="modal-subtitle">Kho linh kiện chính hãng 100% — Bảo hành đổi mới</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveSlotType(null)}
                className="modal-close-btn"
                aria-label="Đóng cửa sổ chọn linh kiện"
                title="Đóng modal"
              >
                <X size={20} />
              </button>
            </div>

            <div className="modal-toolbar">
              <div className="modal-search-box">
                <label htmlFor="builder-modal-search" className="sr-only">
                  Tìm kiếm linh kiện trong danh sách
                </label>
                <Search size={16} className="modal-search-icon" />
                <input
                  id="builder-modal-search"
                  type="search"
                  placeholder={`Tìm ${currentSlotInfo?.label}...`}
                  value={modalSearch}
                  onChange={(e) => setModalSearch(e.target.value)}
                  autoFocus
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
                            <span className="chip-remove-x" aria-hidden="true">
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
                      >
                        Bỏ lọc tất cả ({selectedBrands.length})
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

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
                    const isCurrentSelected = selectedComponents[activeSlotType]?.id === item.id;

                    return (
                      <div
                        key={item.id}
                        className={`modal-comp-card ${isCurrentSelected ? 'selected-comp' : ''}`}
                      >
                        <img src={item.image} alt={item.name} className="modal-comp-img" loading="lazy" />
                        <div className="modal-comp-info">
                          <span className="modal-comp-brand">{item.brand}</span>
                          <h5 className="modal-comp-name" title={item.name}>
                            {item.name}
                          </h5>
                          <div className="modal-comp-price">{formatVND(item.price)}</div>
                        </div>

                        <button
                          type="button"
                          onClick={() => selectComponent(activeSlotType, item)}
                          className={`btn btn-sm ${isCurrentSelected ? 'btn-accent' : 'btn-primary'}`}
                        >
                          {isCurrentSelected ? (
                            <>
                              <CheckCircle2 size={15} />
                              <span>Đang chọn</span>
                            </>
                          ) : (
                            <span>Chọn linh kiện này</span>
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
