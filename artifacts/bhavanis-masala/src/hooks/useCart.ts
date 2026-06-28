import { useState, useEffect } from 'react';

export type CartItem = { id: string; name: string; weight: string; qty: number; price: number };

export function useCart() {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const stored = localStorage.getItem('bhavanis-cart');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('bhavanis-cart', JSON.stringify(items));
  }, [items]);

  const addItem = (item: Omit<CartItem, 'qty'>) => {
    setItems(prev => {
      const existing = prev.find(i => i.id === item.id && i.weight === item.weight);
      if (existing) {
        return prev.map(i => i.id === item.id && i.weight === item.weight ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const removeItem = (id: string, weight: string) => {
    setItems(prev => prev.filter(i => !(i.id === id && i.weight === weight)));
  };

  const updateQty = (id: string, weight: string, qty: number) => {
    if (qty <= 0) {
      removeItem(id, weight);
      return;
    }
    setItems(prev => prev.map(i => i.id === id && i.weight === weight ? { ...i, qty } : i));
  };

  const clearCart = () => setItems([]);

  const totalItems = items.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return { items, addItem, removeItem, updateQty, totalItems, totalPrice, clearCart };
}
