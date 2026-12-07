"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Returns reduced-motion preference only after mount so SSR HTML and the
 * first client render stay identical (avoids hydration mismatches).
 */
export function useHydrationSafeReducedMotion(): boolean {
  const preference = useReducedMotion();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  return ready ? Boolean(preference) : false;
}
