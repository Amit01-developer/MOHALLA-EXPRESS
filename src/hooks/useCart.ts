import { useState, useCallback } from 'react';
import type { CartItem, Product } from '../types';

const getKey = (userId: string) => `mohalla_cart_${userId}`;

function loadCart(userId: string): CartItem[] {
  try {
    const raw = localStorage.getItem(getKey(userId));
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
}

function saveCart(userId: string, items: CartItem[]) {
  try {
    localStorage.setItem(getKey(userId), JSON.stringify(items));
  } catch {
    // ignore
  }
}

export function useCart(userId: string | null): {
  items: CartItem[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  total: number;
  itemCount: number;
} {
  const [items, setItems] = useState<CartItem[]>(() =>
    userId ? loadCart(userId) : []
  );

  const persist = useCallback(
    (next: CartItem[]) => {
      setItems(next);
      if (userId) saveCart(userId, next);
    },
    [userId]
  );

  const addItem = useCallback(
    (product: Product) => {
      setItems(prev => {
        const existing = prev.find(i => i.productId === product.id);
        const next = existing
          ? prev.map(i =>
              i.productId === product.id
                ? { ...i, quantity: i.quantity + 1 }
                : i
            )
          : [
              ...prev,
              {
                productId: product.id,
                storeId: product.storeId,
                name: product.name,
                price: product.price,
                unit: product.unit,
                quantity: 1,
                imageUrl: product.imageUrl,
              },
            ];
        if (userId) saveCart(userId, next);
        return next;
      });
    },
    [userId]
  );

  const removeItem = useCallback(
    (productId: string) => {
      setItems(prev => {
        const next = prev.filter(i => i.productId !== productId);
        if (userId) saveCart(userId, next);
        return next;
      });
    },
    [userId]
  );

  const updateQuantity = useCallback(
    (productId: string, quantity: number) => {
      setItems(prev => {
        const next =
          quantity <= 0
            ? prev.filter(i => i.productId !== productId)
            : prev.map(i =>
                i.productId === productId ? { ...i, quantity } : i
              );
        if (userId) saveCart(userId, next);
        return next;
      });
    },
    [userId]
  );

  const clearCart = useCallback(() => {
    persist([]);
  }, [persist]);

  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return { items, addItem, removeItem, updateQuantity, clearCart, total, itemCount };
}
