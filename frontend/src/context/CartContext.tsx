import React, { createContext, useState, useEffect } from 'react';
import { CartItem, CartContextType } from '../types';

// Tạo Context cho Giỏ hàng
export const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  // === 1. STATE QUẢN LÝ DỮ LIỆU ===
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const savedCart = localStorage.getItem('lightning_pc_cart');
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (err) {
      console.error('Lỗi khi đọc giỏ hàng từ localStorage:', err);
      return [];
    }
  });

  // Trạng thái mở/đóng Sidebar Giỏ hàng
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  // === 2. GỌI API & ĐỒNG BỘ DỮ LIỆU (EFFECTS) ===
  // Tự động lưu giỏ hàng vào localStorage mỗi khi giỏ thay đổi
  useEffect(() => {
    try {
      localStorage.setItem('lightning_pc_cart', JSON.stringify(cart));
    } catch (err) {
      console.error('Lỗi khi lưu giỏ hàng vào localStorage:', err);
    }
  }, [cart]);

  // === 3. HÀM XỬ LÝ LOGIC (HANDLERS) ===
  // Thêm sản phẩm vào giỏ hàng
  const addToCart = (product: any, quantity: number = 1) => {
    setCart((prevCart) => {
      const existItem = prevCart.find((item) => item.id === product.id);
      if (existItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prevCart, { ...product, quantity }];
    });
  };

  // Cập nhật số lượng (+1 hoặc -1)
  const updateQuantity = (id: string, delta: number) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter((item): item is CartItem => item !== null)
    );
  };

  // Xóa sản phẩm khỏi giỏ hàng
  const removeFromCart = (id: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  // Xóa sạch giỏ hàng (khi đặt hàng thành công)
  const clearCart = () => {
    setCart([]);
  };

  // Tính tổng số lượng & tổng tiền
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (Number(item.price) || 0) * item.quantity, 0);

  // === 4. RENDER GIAO DIỆN (TSX) ===
  return (
    <CartContext.Provider
      value={{
        cart,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        totalItems,
        totalPrice
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartContext;
