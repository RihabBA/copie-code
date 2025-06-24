
import React, { createContext, useContext, useState, ReactNode } from 'react';

type CartItem = {
  id: string;  // Changed to string to match how it's used in components
  name: string;
  price: number;
  image: string;
  quantity: number;
};

type BookItem = {
  id: number;
  title: string;
  price: number;
  type: 'ebook' | 'audiobook';
  cover: string;
};

interface ShoppingCartContextType {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;  // Changed to string to match item.id type
  clearCart: () => void;
  cartItemsCount: number;
  cartTotal: number;
}

const ShoppingCartContext = createContext<ShoppingCartContextType | undefined>(undefined);

export function ShoppingCartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = (item: CartItem) => {
    // Check if item already exists in cart
    if (!items.some(cartItem => cartItem.id === item.id)) {
      setItems(prev => [...prev, item]);
    }
  };

  const removeItem = (id: string) => {  // Changed to string to match item.id type
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const clearCart = () => {
    setItems([]);
  };

  const cartItemsCount = items.length;
  
  const cartTotal = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <ShoppingCartContext.Provider value={{
      items,
      addItem,
      removeItem,
      clearCart,
      cartItemsCount,
      cartTotal
    }}>
      {children}
    </ShoppingCartContext.Provider>
  );
}

export const useShoppingCart = (): ShoppingCartContextType => {
  const context = useContext(ShoppingCartContext);
  if (context === undefined) {
    throw new Error('useShoppingCart must be used within a ShoppingCartProvider');
  }
  return context;
};
