"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Product } from "@/data/products";

export interface CartItem {
  id: string; // unique key e.g. "velvet-rose-50ml"
  product: Product;
  size: "50ml" | "100ml";
  quantity: number;
  price: number;
}

interface CartContextType {
  items: CartItem[];
  addItem: (product: Product, size: "50ml" | "100ml", quantity?: number) => void;
  removeItem: (productId: string, size: string) => void;
  updateQuantity: (productId: string, size: string, delta: number) => void;
  setQuantity: (productId: string, size: string, quantity: number) => void;
  updateItemSize: (productId: string, oldSize: "50ml" | "100ml", newSize: "50ml" | "100ml") => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  shippingCost: number;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = "sreedha_cart_v1";

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        setItems(JSON.parse(savedCart));
      }
    } catch (e) {
      console.error("Failed to load cart from localStorage", e);
    } finally {
      setIsInitialized(true);
    }
  }, []);

  // Save cart to localStorage on change
  useEffect(() => {
    if (isInitialized) {
      try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
      } catch (e) {
        console.error("Failed to save cart to localStorage", e);
      }
    }
  }, [items, isInitialized]);

  const addItem = (product: Product, size: "50ml" | "100ml", quantity: number = 1) => {
    const variant = product.variants.find((v) => v.size === size) || product.variants[0];
    const price = variant.price;
    const itemKey = `${product.id}-${size}`;

    setItems((prevItems) => {
      const existingIndex = prevItems.findIndex((item) => item.id === itemKey);
      if (existingIndex > -1) {
        const updated = [...prevItems];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [
          ...prevItems,
          {
            id: itemKey,
            product,
            size,
            quantity,
            price,
          },
        ];
      }
    });

    setIsCartOpen(true);
  };

  const removeItem = (productId: string, size: string) => {
    const itemKey = `${productId}-${size}`;
    setItems((prev) => prev.filter((item) => item.id !== itemKey));
  };

  const updateQuantity = (productId: string, size: string, delta: number) => {
    const itemKey = `${productId}-${size}`;
    setItems((prev) =>
      prev
        .map((item) => {
          if (item.id === itemKey) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter((item): item is CartItem => item !== null)
    );
  };

  const setQuantity = (productId: string, size: string, quantity: number) => {
    const itemKey = `${productId}-${size}`;
    if (quantity <= 0) {
      removeItem(productId, size);
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.id === itemKey ? { ...item, quantity } : item))
    );
  };

  // Strictly preserve in-place item position when updating size
  const updateItemSize = (productId: string, oldSize: "50ml" | "100ml", newSize: "50ml" | "100ml") => {
    if (oldSize === newSize) return;

    setItems((prevItems) => {
      const oldIndex = prevItems.findIndex(
        (item) => item.product.id === productId && item.size === oldSize
      );
      if (oldIndex === -1) return prevItems;

      const oldItem = prevItems[oldIndex];
      const newVariant =
        oldItem.product.variants.find((v) => v.size === newSize) || oldItem.product.variants[0];
      const newKey = `${productId}-${newSize}`;

      // Check if an item with newKey already exists elsewhere in the cart
      const existingOtherIndex = prevItems.findIndex(
        (item, idx) => idx !== oldIndex && item.id === newKey
      );

      if (existingOtherIndex > -1) {
        // If the user already had this exact new size elsewhere, merge into that existing position
        const copy = [...prevItems];
        copy[existingOtherIndex] = {
          ...copy[existingOtherIndex],
          quantity: copy[existingOtherIndex].quantity + oldItem.quantity,
        };
        copy.splice(oldIndex, 1);
        return copy;
      } else {
        // Replace in-place at the exact same index so list order never changes
        const copy = [...prevItems];
        copy[oldIndex] = {
          ...oldItem,
          id: newKey,
          size: newSize,
          price: newVariant.price,
        };
        return copy;
      }
    });
  };

  const clearCart = () => {
    setItems([]);
  };

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);
  const toggleCart = () => setIsCartOpen((prev) => !prev);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingCost = 0; // Complimentary free luxury shipping

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        setQuantity,
        updateItemSize,
        clearCart,
        totalItems,
        subtotal,
        shippingCost,
        isCartOpen,
        openCart,
        closeCart,
        toggleCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
