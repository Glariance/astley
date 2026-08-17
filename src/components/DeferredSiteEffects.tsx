"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const SmoothScroll = dynamic(
  () => import("@/components/SmoothScroll").then((m) => m.SmoothScroll),
  { ssr: false },
);

const ScrollAnimations = dynamic(
  () => import("@/components/ScrollAnimations").then((m) => m.ScrollAnimations),
  { ssr: false },
);

/** Load smooth-scroll + reveal animations after first paint to reduce TBT. */
export function DeferredSiteEffects() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const start = () => setReady(true);

    if (typeof window !== "undefined" && "requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 2500 });
      return () => window.cancelIdleCallback(id);
    }

    const t = globalThis.setTimeout(start, 1200);
    return () => globalThis.clearTimeout(t);
  }, []);

  if (!ready) return null;

  return (
    <>
      <SmoothScroll />
      <ScrollAnimations />
    </>
  );
}
