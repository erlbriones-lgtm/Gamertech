import { createContext, useContext, useState, useEffect, useMemo, type ReactNode } from 'react';
import type { CartItem } from '../lib/supabase';

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: CartItem) => boolean;
  removeFromCart: (index: number) => void;
  updateQuantity: (index: number, qty: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
}

const CartContext = createContext<CartContextType | null>(null);

function parsePrice(price: string): number {
  return parseFloat(String(price).replace(/[^0-9.]/g, '')) || 0;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('gamertech_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('gamertech_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (item: CartItem): boolean => {
    let success = true;
    setCart(prev => {
      const existing = prev.findIndex(c => c.name === item.name);
      if (existing >= 0) {
        const currentQty = prev[existing].quantity || 1;
        if (currentQty >= item.stock) {
          success = false;
          return prev;
        }
        return prev.map((c, i) =>
          i === existing ? { ...c, quantity: currentQty + 1 } : c
        );
      }
      if (item.stock < 1) {
        success = false;
        return prev;
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    return success;
  };

  const removeFromCart = (index: number) => {
    setCart(prev => prev.filter((_, i) => i !== index));
  };

  const updateQuantity = (index: number, qty: number) => {
    if (qty < 1) {
      removeFromCart(index);
      return;
    }
    setCart(prev => prev.map((c, i) => {
      if (i === index) {
        if (qty > c.stock) return { ...c, quantity: c.stock };
        return { ...c, quantity: qty };
      }
      return c;
    }));
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem('gamertech_cart');
  };

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + (item.quantity || 1), 0),
    [cart]
  );

  const cartTotal = useMemo(
    () => cart.reduce((sum, item) => sum + parsePrice(item.price) * (item.quantity || 1), 0),
    [cart]
  );

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, cartCount, cartTotal }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
