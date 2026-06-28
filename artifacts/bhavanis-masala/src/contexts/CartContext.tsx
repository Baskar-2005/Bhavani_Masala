import React, { createContext, useContext, ReactNode } from 'react';
import { useCart, CartItem } from '@/hooks/useCart';

type CartContextType = ReturnType<typeof useCart> & {
  isDrawerOpen: boolean;
  setIsDrawerOpen: (val: boolean) => void;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const cart = useCart();
  const [isDrawerOpen, setIsDrawerOpen] = React.useState(false);

  return (
    <CartContext.Provider value={{ ...cart, isDrawerOpen, setIsDrawerOpen }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCartContext() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCartContext must be used within CartProvider');
  return context;
}
