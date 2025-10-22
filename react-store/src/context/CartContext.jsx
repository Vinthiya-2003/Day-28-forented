import React, { createContext, useState, useEffect } from 'react';

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem('cart') || '[]'); } catch { return []; }
  });

  useEffect(() => localStorage.setItem('cart', JSON.stringify(items)), [items]);

  function add(product, qty = 1) {
    setItems(prev => {
      const idx = prev.findIndex(i => i.product.id === product.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx].quantity += qty;
        return copy;
      }
      return [...prev, { product, quantity: qty }];
    });
  }

  function remove(productId) {
    setItems(prev => prev.filter(i => i.product.id !== productId));
  }

  function clear() {
    setItems([]);
  }

  function total() {
    return items.reduce((s, it) => s + Number(it.product.price) * it.quantity, 0);
  }

  return (
    <CartContext.Provider value={{ items, add, remove, clear, total }}>
      {children}
    </CartContext.Provider>
  );
}
