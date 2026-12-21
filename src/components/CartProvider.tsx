"use client";

import { createContext, useContext, useSyncExternalStore, ReactNode } from "react";
import { Product } from "@/data/products";
import { getSizeTier, SizeTierId } from "@/lib/brand";

export type CartItem = {
  key: string; // `${product.id}:${size}`
  product: Product;
  size: SizeTierId;
  unitPrice: number;
  quantity: number;
};

type CartContextType = {
  items: CartItem[];
  addToCart: (product: Product, size?: SizeTierId) => void;
  removeFromCart: (itemKey: string) => void;
  updateQuantity: (itemKey: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);
const STORAGE_KEY = "nord-and-petal-cart-v2";
const EMPTY_CART: CartItem[] = [];

const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedParsed: CartItem[] = EMPTY_CART;

function emitChange() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) emitChange();
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
  }
  return () => {
    listeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
    }
  };
}

function getSnapshot(): CartItem[] {
  if (typeof window === "undefined") return EMPTY_CART;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (raw === cachedRaw) return cachedParsed;
  cachedRaw = raw;
  if (!raw) {
    cachedParsed = EMPTY_CART;
    return cachedParsed;
  }
  try {
    const parsed = JSON.parse(raw);
    cachedParsed = Array.isArray(parsed) ? parsed : EMPTY_CART;
  } catch {
    cachedParsed = EMPTY_CART;
  }
  return cachedParsed;
}

function getServerSnapshot(): CartItem[] {
  return EMPTY_CART;
}

function writeCart(next: CartItem[]) {
  const serialized = JSON.stringify(next);
  cachedRaw = serialized;
  cachedParsed = next;
  if (typeof window !== "undefined") {
    window.localStorage.setItem(STORAGE_KEY, serialized);
  }
  emitChange();
}

export function CartProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const addToCart = (product: Product, size: SizeTierId = "standard") => {
    const tier = getSizeTier(size);
    const unitPrice = product.price + (product.fixedSize ? 0 : tier.delta);
    const effectiveSize: SizeTierId = product.fixedSize ? "standard" : size;
    const key = `${product.id}:${effectiveSize}`;

    const current = getSnapshot();
    const existing = current.find((item) => item.key === key);
    const next = existing
      ? current.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        )
      : [...current, { key, product, size: effectiveSize, unitPrice, quantity: 1 }];
    writeCart(next);
  };

  const removeFromCart = (itemKey: string) => {
    const next = getSnapshot().filter((item) => item.key !== itemKey);
    writeCart(next);
  };

  const updateQuantity = (itemKey: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemKey);
      return;
    }
    const next = getSnapshot().map((item) =>
      item.key === itemKey ? { ...item, quantity } : item
    );
    writeCart(next);
  };

  const clearCart = () => writeCart([]);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
