"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, Trash2, X } from "lucide-react";
import { books, formatPrice } from "@/data/books";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/Button";

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    subtotal,
    clearCart,
  } = useCart();

  return (
    <AnimatePresence>
      {isOpen ? (
        <>
          <motion.button
            type="button"
            aria-label="Close cart backdrop"
            className="fixed inset-0 z-[75] bg-secondary/45"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            className="fixed inset-y-0 right-0 z-[76] flex w-full max-w-md flex-col bg-white shadow-soft"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <div>
                <h2 className="text-lg font-semibold text-primary-text">
                  Shopping Cart
                </h2>
                <p className="text-xs text-slate-500">
                  Demo cart — items are stored locally only.
                </p>
              </div>
              <button
                type="button"
                onClick={closeCart}
                className="rounded-lg p-2 hover:bg-primary-light"
                aria-label="Close cart"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
                  <p className="font-medium text-primary-text">
                    Your cart is empty
                  </p>
                  <p className="text-sm text-slate-500">
                    Browse books and add physical titles to your cart.
                  </p>
                  <Button href="/books" onClick={closeCart}>
                    Explore Books
                  </Button>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((item) => {
                    const book = books.find((b) => b.id === item.bookId);
                    if (!book) return null;
                    return (
                      <li
                        key={`${item.bookId}-${item.format}`}
                        className="flex gap-3 rounded-xl border border-border p-3"
                      >
                        <div className="relative h-24 w-16 shrink-0 overflow-hidden rounded-md bg-primary-light">
                          <Image
                            src={book.coverImage}
                            alt={book.coverAlt}
                            fill
                            className="object-cover"
                            sizes="64px"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <Link
                            href={`/books/${book.slug}`}
                            onClick={closeCart}
                            className="line-clamp-2 text-sm font-semibold text-primary-text hover:text-primary"
                          >
                            {book.title}
                          </Link>
                          <p className="mt-1 text-xs capitalize text-slate-500">
                            {item.format.replace("-", " ")}
                          </p>
                          <p className="mt-1 text-sm font-semibold text-secondary">
                            {formatPrice(book.price)}
                          </p>
                          <div className="mt-2 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-lg border border-border">
                              <button
                                type="button"
                                className="p-1.5 hover:bg-primary-light"
                                aria-label="Decrease quantity"
                                onClick={() =>
                                  updateQuantity(
                                    item.bookId,
                                    item.format,
                                    item.quantity - 1,
                                  )
                                }
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="min-w-8 text-center text-sm font-medium">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                className="p-1.5 hover:bg-primary-light"
                                aria-label="Increase quantity"
                                onClick={() =>
                                  updateQuantity(
                                    item.bookId,
                                    item.format,
                                    item.quantity + 1,
                                  )
                                }
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <button
                              type="button"
                              className="rounded-lg p-2 text-error hover:bg-red-50"
                              aria-label={`Remove ${book.title}`}
                              onClick={() =>
                                removeItem(item.bookId, item.format)
                              }
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {items.length > 0 ? (
              <div className="space-y-3 border-t border-border p-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Subtotal</span>
                  <span className="text-lg font-semibold text-secondary">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  Checkout and payments will be available after backend
                  integration. This is a frontend demo cart.
                </p>
                <Button href="/cart" className="w-full" onClick={closeCart}>
                  View Cart
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  className="w-full"
                  onClick={clearCart}
                >
                  Clear Cart
                </Button>
              </div>
            ) : null}
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
