"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getProduct, type Colour, type PurchaseType, type Size } from "@/lib/products";

export type CartItem = {
  productId: string;
  colour: Colour;
  size: Size;
  quantity: number;
  purchaseType: PurchaseType;
};

type CartContextValue = {
  items: CartItem[];
  count: number;
  addItem: (item: CartItem) => void;
  updateQuantity: (item: CartItem, quantity: number) => void;
  removeItem: (item: CartItem) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const storageKey = "unmarked-cart";

function isCartItem(item: unknown): item is CartItem {
  if (!item || typeof item !== "object") return false;
  const value = item as Partial<CartItem>;
  return (
    Boolean(getProduct(value.productId ?? "")) &&
    (value.colour === "White" || value.colour === "Black") &&
    ["XS", "S", "M", "L", "XL", "XXL"].includes(value.size ?? "") &&
    typeof value.quantity === "number" &&
    value.quantity > 0 &&
    (value.purchaseType === "single" || value.purchaseType === "core-two-pack")
  );
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(storageKey) ?? "[]");
      if (Array.isArray(saved)) setItems(saved.filter(isCartItem));
    } catch {
      window.localStorage.removeItem(storageKey);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(items));
  }, [items]);

  const addItem = useCallback((next: CartItem) => {
    setItems((current) => {
      const found = current.find(
        (item) => item.productId === next.productId && item.colour === next.colour && item.size === next.size && item.purchaseType === next.purchaseType,
      );
      if (!found) return [...current, next];
      return current.map((item) =>
        item === found ? { ...item, quantity: item.quantity + next.quantity } : item,
      );
    });
  }, []);

  const removeItem = useCallback((target: CartItem) => {
    setItems((current) =>
      current.filter(
        (item) =>
          !(
            item.productId === target.productId &&
            item.colour === target.colour &&
            item.size === target.size &&
            item.purchaseType === target.purchaseType
          ),
      ),
    );
  }, []);

  const updateQuantity = useCallback((target: CartItem, quantity: number) => {
    if (quantity < 1) return removeItem(target);
    setItems((current) =>
      current.map((item) =>
          item.productId === target.productId &&
          item.colour === target.colour &&
          item.size === target.size &&
          item.purchaseType === target.purchaseType
          ? { ...item, quantity }
          : item,
      ),
    );
  }, [removeItem]);

  const clearCart = useCallback(() => setItems([]), []);

  const value = useMemo(
    () => ({
      items,
      count: items.reduce((total, item) => total + item.quantity, 0),
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    }),
    [items, addItem, updateQuantity, removeItem, clearCart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}
