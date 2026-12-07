"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { mainNavigation } from "@/data/navigation";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/Button";

interface MobileNavigationProps {
  open: boolean;
  onClose: () => void;
}

export function MobileNavigation({ open, onClose }: MobileNavigationProps) {
  const { user, logoutDemo } = useAuth();

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            aria-label="Close menu backdrop"
            className="fixed inset-0 z-[70] bg-secondary/40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.nav
            aria-label="Mobile"
            className="fixed inset-y-0 right-0 z-[71] flex w-[min(100%,320px)] flex-col bg-white shadow-soft lg:hidden"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <p className="font-semibold text-secondary">Menu</p>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-2 hover:bg-primary-light"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <ul className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
              {mainNavigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="block rounded-xl px-3 py-3 text-sm font-medium text-primary-text transition hover:bg-primary-light hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="space-y-3 border-t border-border p-4">
              {user ? (
                <>
                  <p className="px-1 text-sm text-slate-600">
                    Signed in as{" "}
                    <span className="font-semibold text-primary-text">
                      {user.name}
                    </span>{" "}
                    (demo)
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full"
                    onClick={() => {
                      logoutDemo();
                      onClose();
                    }}
                  >
                    Log out
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    href="/login"
                    variant="outline"
                    className="w-full"
                    onClick={onClose}
                  >
                    Login
                  </Button>
                  <Button href="/signup" className="w-full" onClick={onClose}>
                    Sign Up
                  </Button>
                </>
              )}
            </div>
          </motion.nav>
        </>
      ) : null}
    </AnimatePresence>
  );
}
