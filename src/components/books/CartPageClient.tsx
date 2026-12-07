"use client";

import Image from "next/image";
import Link from "next/link";
import { books, formatPrice } from "@/data/books";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function CartPageClient() {
  const { items, subtotal, updateQuantity, removeItem, clearCart } = useCart();

  return (
    <section className="section-space">
      <Container className="max-w-4xl">
        {items.length === 0 ? (
          <div className="rounded-[12px] border border-border bg-white p-10 text-center shadow-card">
            <p className="text-lg font-semibold text-primary-text">
              Your cart is empty
            </p>
            <p className="mt-2 text-slate-600">
              Explore books and add physical titles to continue.
            </p>
            <Button href="/books" className="mt-6">
              Explore Books
            </Button>
          </div>
        ) : (
          <div className="space-y-6">
            <ul className="space-y-4">
              {items.map((item) => {
                const book = books.find((entry) => entry.id === item.bookId);
                if (!book) return null;
                return (
                  <li
                    key={`${item.bookId}-${item.format}`}
                    className="flex flex-col gap-4 rounded-[12px] border border-border bg-white p-4 shadow-card sm:flex-row"
                  >
                    <div className="relative h-36 w-28 shrink-0 overflow-hidden rounded-lg bg-primary-light">
                      <Image
                        src={book.coverImage}
                        alt={book.coverAlt}
                        fill
                        className="object-cover"
                        sizes="112px"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between gap-3">
                      <div>
                        <Link
                          href={`/books/${book.slug}`}
                          className="text-lg font-semibold text-primary-text hover:text-primary"
                        >
                          {book.title}
                        </Link>
                        <p className="mt-1 text-sm capitalize text-slate-500">
                          {item.format.replace("-", " ")}
                        </p>
                        <p className="mt-2 font-semibold text-secondary">
                          {formatPrice(book.price)}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-3">
                        <label className="text-sm text-slate-600">
                          Qty
                          <input
                            type="number"
                            min={1}
                            value={item.quantity}
                            onChange={(event) =>
                              updateQuantity(
                                item.bookId,
                                item.format,
                                Number(event.target.value),
                              )
                            }
                            className="ml-2 h-10 w-20 rounded-lg border border-border px-2"
                          />
                        </label>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeItem(item.bookId, item.format)}
                        >
                          Remove
                        </Button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="rounded-[12px] border border-border bg-white p-6 shadow-card">
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Subtotal</span>
                <span className="text-2xl font-semibold text-secondary">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <p className="mt-3 text-sm text-slate-500">
                This is a frontend demo cart saved in your browser only. Payment
                processing is not enabled.
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <Button type="button" disabled className="sm:flex-1">
                  Checkout Coming Soon
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="sm:flex-1"
                  onClick={clearCart}
                >
                  Clear Cart
                </Button>
              </div>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
