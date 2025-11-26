import React, { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const raw = localStorage.getItem("cart");
    return raw ? JSON.parse(raw) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addItem = (item) => {
    setCart((prev) => {
      const found = prev.find((p) => p.menuId === item.menuId);
      if (found) {
        return prev.map((p) => (p.menuId === item.menuId ? { ...p, quantity: p.quantity + item.quantity } : p));
      }
      return [...prev, item];
    });
  };

  const updateQuantity = (menuId, quantity) => {
    setCart((prev) => prev.map((p) => (p.menuId === menuId ? { ...p, quantity } : p)));
  };

  const removeItem = (menuId) => setCart((prev) => prev.filter((p) => p.menuId !== menuId));

  const clearCart = () => setCart([]);

  const totalPrice = cart.reduce((s, i) => s + i.price * i.quantity, 0);

  return <CartContext.Provider value={{ cart, addItem, updateQuantity, removeItem, clearCart, totalPrice }}>{children}</CartContext.Provider>;
};
