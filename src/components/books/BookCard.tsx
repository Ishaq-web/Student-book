"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import type { Book } from "@/types/book";
import { formatPrice } from "@/data/books";
import { useCart } from "@/context/CartContext";
import { BookImage } from "@/components/books/BookImage";
import { BookRating } from "@/components/books/BookRating";
import { ProductBadge } from "@/components/books/ProductBadge";
import { Button } from "@/components/ui/Button";

interface BookCardProps {
  book: Book;
  showAddToCart?: boolean;
  priority?: boolean;
}

export function BookCard({
  book,
  showAddToCart = true,
  priority = false,
}: BookCardProps) {
  const { addItem } = useCart();
  const href = `/books/${book.slug}`;
  const canAddPhysical =
    showAddToCart &&
    book.formats.includes("physical") &&
    book.stock === "in-stock" &&
    book.price !== null;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[12px] border border-border bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-soft">
      <Link href={href} className="relative block p-4 pb-0">
        <BookImage
          src={book.coverImage}
          alt={book.coverAlt}
          priority={priority}
        />
        <div className="absolute left-6 top-6 flex flex-wrap gap-1.5">
          {book.isBestseller ? (
            <ProductBadge label="Bestseller" tone="accent" />
          ) : null}
          {book.isNewArrival ? (
            <ProductBadge label="New Arrival" tone="primary" />
          ) : null}
          {book.isFreePdf ? (
            <ProductBadge label="Free PDF" tone="success" />
          ) : null}
        </div>
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex flex-wrap gap-1.5">
          {book.formats.includes("physical") ? (
            <ProductBadge label="Physical Book" tone="secondary" />
          ) : null}
          {book.formats.includes("paid-pdf") ? (
            <ProductBadge label="Paid PDF" tone="primary" />
          ) : null}
          {book.formats.includes("free-pdf") && !book.isFreePdf ? (
            <ProductBadge label="Free PDF" tone="success" />
          ) : null}
          <ProductBadge
            label={book.stock === "in-stock" ? "In Stock" : "Out of Stock"}
            tone={book.stock === "in-stock" ? "success" : "warning"}
          />
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            {book.publisher}
          </p>
          <h3 className="mt-1 text-base font-semibold leading-snug text-primary-text">
            <Link href={href} className="transition hover:text-primary">
              {book.title}
            </Link>
          </h3>
        </div>

        {typeof book.rating === "number" ? (
          <BookRating rating={book.rating} reviewCount={book.reviewCount} />
        ) : null}

        <div className="mt-auto flex items-center justify-between gap-3 pt-1">
          <p className="text-lg font-semibold text-secondary">
            {formatPrice(book.price)}
          </p>
          <Button href={href} variant="outline" size="sm" className="px-3">
            View Details
          </Button>
        </div>

        {canAddPhysical ? (
          <Button
            type="button"
            variant="primary"
            size="sm"
            className="w-full"
            onClick={() => addItem(book.id, "physical")}
          >
            <ShoppingCart className="h-4 w-4" aria-hidden />
            Add to Cart
          </Button>
        ) : null}
      </div>
    </article>
  );
}
