"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { useHydrationSafeReducedMotion } from "@/hooks/useHydrationSafeReducedMotion";

export function HeroSection() {
  const router = useRouter();
  const reduceMotion = useHydrationSafeReducedMotion();
  const [query, setQuery] = useState("");

  const onSearch = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = query.trim();
    router.push(trimmed ? `/books?q=${encodeURIComponent(trimmed)}` : "/books");
  };

  return (
    <section className="relative overflow-hidden bg-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.10),transparent_45%),radial-gradient(circle_at_bottom_left,rgba(245,158,11,0.08),transparent_40%)]" />
      <Container className="relative grid items-center gap-10 py-14 lg:grid-cols-12 lg:gap-8 lg:py-20">
        <motion.div
          className="lg:col-span-6"
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-4 inline-flex rounded-full bg-primary-light px-3 py-1 text-sm font-semibold text-primary">
            Your Partner in Learning
          </p>
          <h1 className="max-w-xl text-[36px] font-bold leading-[1.1] tracking-tight text-secondary sm:text-[44px] lg:text-[56px]">
            Books for Every Student Journey.
          </h1>
          <p className="mt-5 max-w-lg text-base text-slate-600 sm:text-lg">
            Discover educational books, explore digital resources, and find
            everything you need for your next step in learning.
          </p>

          <form
            onSubmit={onSearch}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <label htmlFor="hero-search" className="sr-only">
              Search books
            </label>
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="hero-search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by title, author, ISBN, board or subject..."
                className="h-[52px] w-full rounded-xl border border-border bg-white pl-11 pr-4 text-sm shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <Button type="submit" className="sm:min-w-[140px]">
              Search
            </Button>
          </form>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button href="/books">Explore Books</Button>
            <Button href="/free-pdfs" variant="outline">
              Browse Free PDFs
            </Button>
          </div>
        </motion.div>

        <motion.div
          className="relative lg:col-span-6"
          initial={reduceMotion ? false : { opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-primary-light shadow-soft">
            <Image
              src="/images/hero-books.svg"
              alt="Educational books arranged for student learning"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 560px"
            />
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
