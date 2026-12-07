"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { getBestsellerBooks, getNewArrivalBooks } from "@/data/books";
import { BookCard } from "@/components/books/BookCard";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

type Tab = "bestsellers" | "new-arrivals";

export function BestsellersSection() {
  const [tab, setTab] = useState<Tab>("bestsellers");
  const bestsellers = getBestsellerBooks();
  const newArrivals = getNewArrivalBooks();
  const books = tab === "bestsellers" ? bestsellers : newArrivals;

  return (
    <section className="section-space">
      <Container>
        <SectionHeading
          title="Discover What's Popular"
          description="Explore popular picks and the latest additions to our bookstore."
          actionHref="/bestsellers"
          actionLabel="View All"
        />

        <div
          role="tablist"
          aria-label="Popular books"
          className="mb-8 inline-flex rounded-xl border border-border bg-white p-1"
        >
          {(
            [
              { id: "bestsellers", label: "Bestsellers" },
              { id: "new-arrivals", label: "New Arrivals" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              className={cn(
                "rounded-lg px-5 py-2.5 text-sm font-semibold transition",
                tab === item.id
                  ? "bg-primary text-white"
                  : "text-slate-600 hover:text-primary",
              )}
              onClick={() => setTab(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {books.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </motion.div>
        </AnimatePresence>
      </Container>
    </section>
  );
}
