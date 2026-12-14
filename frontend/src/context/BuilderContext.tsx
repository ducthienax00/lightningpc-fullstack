import React, { createContext, useState, useEffect } from 'react';
import { ComponentItem, BuilderContextType } from '../types';

// Tạo Context cho Bộ cấu hình PC
export const BuilderContext = createContext<BuilderContextType | undefined>(undefined);

const INITIAL_BUILD: Record<string, ComponentItem | null> = {
  cpu: null,
  mainboard: null,
  ram: null,
  vga: null,
  storage: null,
  psu: null,
  case: null,
  cooler: null,
  monitor: null,
  gear: null,
  accessories: null
};

export const BuilderProvider = ({ children }: { children: React.ReactNode }) => {
  // === 1. STATE QUẢN LÝ DỮ LIỆU ===
  const [selectedComponents, setSelectedComponents] = useState<Record<string, ComponentItem | null>>(() => {
    try {
      const savedBuild = localStorage.getItem('lightning_pc_build');
      return savedBuild ? JSON.parse(savedBuild) : INITIAL_BUILD;
    } catch (err) {
      console.error('Lỗi khi đọc cấu hình PC từ localStorage:', err);
      return INITIAL_BUILD;
    }
  });

  // Modal chọn linh kiện đang mở cho nhóm nào (null nếu đóng)
  const [activeSlotType, setActiveSlotType] = useState<string | null>(null);

  // === 2. GỌI API & ĐỒNG BỘ DỮ LIỆU (EFFECTS) ===
  // Đồng bộ cấu hình đang chọn vào localStorage
  useEffect(() => {
    try {
      localStorage.setItem('lightning_pc_build', JSON.stringify(selectedComponents));
    } catch (err) {
      console.error('Lỗi khi lưu cấu hình PC vào localStorage:', err);
    }
  }, [selectedComponents]);

  // === 3. HÀM XỬ LÝ LOGIC (HANDLERS) ===
  // Chọn hoặc đổi linh kiện cho 1 slot
  const selectComponent = (type: string, component: ComponentItem) => {
    setSelectedComponents((prev) => ({
      ...prev,
      [type]: component
    }));
    setActiveSlotType(null); // Đóng modal sau khi chọn
  };

  // Gỡ bỏ linh kiện khỏi 1 slot
  const removeComponent = (type: string) => {
    setSelectedComponents((prev) => ({
      ...prev,
      [type]: null
    }));
  };

  // Đặt lại toàn bộ cấu hình về trống
  const resetBuild = () => {
    if (window.confirm('Bạn có chắc muốn làm mới toàn bộ cấu hình đã chọn?')) {
      setSelectedComponents(INITIAL_BUILD);
    }
  };

  // Tính tổng tiền toàn bộ các linh kiện đã chọn
  const totalBuilderPrice = Object.values(selectedComponents).reduce((sum, item) => {
    return sum + (item ? Number(item.price) || 0 : 0);
  }, 0);

  // Đếm số lượng linh kiện đã chọn
  const selectedCount = Object.values(selectedComponents).filter(Boolean).length;

  // Thêm toàn bộ các linh kiện đã chọn vào giỏ hàng
  const addBuildToCart = (addToCart: (product: any) => void): boolean => {
    const chosenItems = Object.values(selectedComponents).filter(Boolean) as ComponentItem[];
    if (chosenItems.length === 0) {
      alert('Vui lòng chọn ít nhất 1 linh kiện trước khi thêm vào giỏ hàng!');
      return false;
    }

    chosenItems.forEach((item) => {
      addToCart({
        id: item.id,
        name: `[Linh kiện PC] ${item.name}`,
        price: item.price,
        originalPrice: item.price,
        image: item.image,
        category: 'Linh kiện'
      });
    });

    return true;
  };

  // === 4. RENDER GIAO DIỆN (TSX) ===
  return (
    <BuilderContext.Provider
      value={{
        selectedComponents,
        activeSlotType,
        setActiveSlotType,
        selectComponent,
        removeComponent,
        resetBuild,
        totalBuilderPrice,
        selectedCount,
        addBuildToCart
      }}
    >
      {children}
    </BuilderContext.Provider>
  );
};

export default BuilderContext;
