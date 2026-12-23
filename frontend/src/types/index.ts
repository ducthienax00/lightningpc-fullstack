// ==========================================
// ĐỊNH NGHĨA TYPES CHUẨN TOÀN CỤC (FRONTEND)
// ==========================================

import React from 'react';

// 1. Người dùng & Xác thực (Auth)
export interface User {
  _id?: string;
  id?: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  createdAt?: string;
}

export interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; user?: User; message?: string }>;
  register: (name: string, email: string, password: string, role?: string) => Promise<{ success: boolean; user?: User; message?: string }>;
  logout: () => void;
  isAdmin: boolean;
  isAuthenticated: boolean;
}

// 2. Sản phẩm (PC & Laptop)
export interface ProductSpecs {
  cpu?: string;
  gpu?: string;
  ram?: string;
  storage?: string;
  mainboard?: string;
  psu?: string;
  case?: string;
  cooler?: string;
  screen?: string;
  weight?: string;
  battery?: string;
  os?: string;
  [key: string]: string | undefined;
}

export interface Product {
  _id?: string;
  id: string;
  name: string;
  category: 'pc' | 'laptop' | string;
  brand: string;
  price: number;
  originalPrice: number;
  discount: number;
  image: string;
  badge?: string;
  specs: ProductSpecs;
  inStock?: boolean;
}

// 3. Giỏ hàng (Cart)
export interface CartItem {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category?: string;
  quantity: number;
  [key: string]: any;
}

export interface CartContextType {
  cart: CartItem[];
  isCartOpen: boolean;
  setIsCartOpen: React.Dispatch<React.SetStateAction<boolean>>;
  addToCart: (product: any, quantity?: number) => void;
  updateQuantity: (id: string, delta: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

// 4. Linh kiện PC Builder
export interface ComponentSpecs {
  vendor?: 'intel' | 'amd' | 'nvidia' | string;
  socket?: string;
  ramType?: 'DDR4' | 'DDR5' | string;
  tdp?: number;
  wattage?: number;
  vram?: string;
  capacity?: string;
  formFactor?: string;
  [key: string]: string | number | undefined;
}

export interface ComponentItem {
  _id?: string;
  id: string;
  category: string;
  name: string;
  brand: string;
  price: number;
  image: string;
  specs?: ComponentSpecs;
  description?: string;
}

export interface BuilderContextType {
  selectedComponents: Record<string, ComponentItem | null>;
  activeSlotType: string | null;
  setActiveSlotType: React.Dispatch<React.SetStateAction<string | null>>;
  selectComponent: (type: string, component: ComponentItem) => void;
  removeComponent: (type: string) => void;
  resetBuild: () => void;
  totalBuilderPrice: number;
  selectedCount: number;
  addBuildToCart: (addToCart: (product: any) => void) => boolean;
}
