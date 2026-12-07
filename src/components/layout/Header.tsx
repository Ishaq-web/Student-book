"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { BookOpen, Menu, Search, ShoppingCart, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { mainNavigation } from "@/data/navigation";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/Button";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logoutDemo } = useAuth();
  const { itemCount, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  const submitSearch = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    router.push(`/books?q=${encodeURIComponent(trimmed)}`);
    setSearchOpen(false);
    setQuery("");
  };

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 border-b border-transparent bg-white/95 backdrop-blur transition-all duration-300",
          scrolled && "border-border shadow-sm",
        )}
      >
        <div className="container-site flex h-[72px] items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 text-secondary"
            aria-label="Student Book Agency home"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white">
              <BookOpen className="h-5 w-5" aria-hidden />
            </span>
            <span className="text-base font-bold leading-tight sm:text-lg">
              Student Book
              <span className="block text-sm font-semibold text-primary sm:inline sm:ml-1 sm:text-lg">
                Agency
              </span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {mainNavigation.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-lg px-3 py-2 text-sm font-medium transition",
                    active
                      ? "bg-primary-light text-primary"
                      : "text-slate-700 hover:bg-primary-light hover:text-primary",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              className="rounded-xl p-2.5 text-slate-700 transition hover:bg-primary-light hover:text-primary"
              aria-label="Search books"
              aria-expanded={searchOpen}
            >
              {searchOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Search className="h-5 w-5" />
              )}
            </button>

            <div className="hidden items-center gap-2 md:flex">
              {user ? (
                <>
                  <span className="max-w-[140px] truncate text-sm font-medium text-slate-600">
                    {user.name}
                  </span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={logoutDemo}
                  >
                    Log out
                  </Button>
                </>
              ) : (
                <>
                  <Button href="/login" variant="ghost" size="sm">
                    Login
                  </Button>
                  <Button href="/signup" size="sm">
                    Sign Up
                  </Button>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={openCart}
              className="relative rounded-xl p-2.5 text-slate-700 transition hover:bg-primary-light hover:text-primary"
              aria-label={`Shopping cart, ${itemCount} items`}
            >
              <ShoppingCart className="h-5 w-5" />
              {itemCount > 0 ? (
                <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[11px] font-bold text-secondary">
                  {itemCount}
                </span>
              ) : null}
            </button>

            <button
              type="button"
              className="rounded-xl p-2.5 text-slate-700 transition hover:bg-primary-light hover:text-primary lg:hidden"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {searchOpen ? (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-border bg-white"
            >
              <form
                onSubmit={submitSearch}
                className="container-site flex items-center gap-3 py-4"
              >
                <label htmlFor="header-search" className="sr-only">
                  Search books
                </label>
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="header-search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search by title, author, ISBN, board or subject..."
                    className="h-[52px] w-full rounded-xl border border-border bg-background pl-11 pr-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                    autoFocus
                  />
                </div>
                <Button type="submit">Search</Button>
              </form>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>

      <MobileNavigation open={mobileOpen} onClose={() => setMobileOpen(false)} />
      <CartDrawer />
    </>
  );
}
