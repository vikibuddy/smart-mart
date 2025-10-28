import React, { createContext, useMemo, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prev) => {
      const idx = prev.findIndex((i) => String(i.code) === String(product.code));
      if (idx !== -1) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], quantity: (copy[idx].quantity || 1) + 1 };
        return copy;
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const decreaseFromCart = (product) => {
    setCart((prev) => {
      const idx = prev.findIndex((i) => String(i.code) === String(product.code));
      if (idx === -1) return prev;
      const item = prev[idx];
      if ((item.quantity || 1) > 1) {
        const copy = [...prev];
        copy[idx] = { ...item, quantity: item.quantity - 1 };
        return copy;
      }
      // if quantity goes to 0, remove item
      return prev.filter((i) => String(i.code) !== String(product.code));
    });
  };

  // Works with either an item object or a code string/number
  const removeFromCart = (target) => {
    const code =
      typeof target === "string" || typeof target === "number"
        ? String(target)
        : String(target?.code);
    setCart((prev) => prev.filter((i) => String(i.code) !== code));
  };

  const clearCart = () => setCart([]);

  const { totalQuantity, totalPrice } = useMemo(() => {
    const totalQuantity = cart.reduce((sum, i) => sum + (i.quantity || 1), 0);
    const totalPrice = cart.reduce(
      (sum, i) => sum + i.price * (i.quantity || 1),
      0
    );
    return { totalQuantity, totalPrice };
  }, [cart]);

  return (
    <CartContext.Provider
      value={{
        cart,
        setCart,
        addToCart,
        decreaseFromCart,
        removeFromCart,
        clearCart,
        totalQuantity,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
