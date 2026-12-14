// === CUSTOM HOOK: useCart (TYPESCRIPT) ===
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { CartContextType } from '../types';

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart phải được sử dụng bên trong CartProvider');
  }
  return context;
};

export default useCart;
