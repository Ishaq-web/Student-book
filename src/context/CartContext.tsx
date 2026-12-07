"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { BookFormat, CartItem } from "@/types/book";
import { books } from "@/data/books";

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (bookId: string, format?: BookFormat) => void;
  removeItem: (bookId: string, format: BookFormat) => void;
  updateQuantity: (bookId: string, format: BookFormat, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "sba-cart-demo";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartItem[];
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      // Demo cart only — ignore corrupt storage
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, hydrated]);

  const addItem = useCallback((bookId: string, format: BookFormat = "physical") => {
    setItems((prev) => {
      const existing = prev.find(
        (item) => item.bookId === bookId && item.format === format,
      );
      if (existing) {
        return prev.map((item) =>
          item.bookId === bookId && item.format === format
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prev, { bookId, format, quantity: 1 }];
    });
    setIsOpen(true);
  }, []);

  const removeItem = useCallback((bookId: string, format: BookFormat) => {
    setItems((prev) =>
      prev.filter((item) => !(item.bookId === bookId && item.format === format)),
    );
  }, []);

  const updateQuantity = useCallback(
    (bookId: string, format: BookFormat, quantity: number) => {
      if (quantity <= 0) {
        removeItem(bookId, format);
        return;
      }
      setItems((prev) =>
        prev.map((item) =>
          item.bookId === bookId && item.format === format
            ? { ...item, quantity }
            : item,
        ),
      );
    },
    [removeItem],
  );

  const clearCart = useCallback(() => setItems([]), []);

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  );

  const subtotal = useMemo(() => {
    return items.reduce((sum, item) => {
      const book = books.find((b) => b.id === item.bookId);
      if (!book || book.price === null) return sum;
      return sum + book.price * item.quantity;
    }, 0);
  }, [items]);

  const value = useMemo(
    () => ({
      items,
      itemCount,
      subtotal,
      isOpen,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    }),
    [
      items,
      itemCount,
      subtotal,
      isOpen,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}
