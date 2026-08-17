"use client";

import { ChevronUp } from "lucide-react";

export function FooterScrollToTop() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      aria-label="Scroll to top"
      onClick={scrollToTop}
      className="flex h-12 w-12 md:h-14 md:w-14 shrink-0 items-center justify-center rounded-full border border-primary/80 bg-ink/60 text-background/95 backdrop-blur-sm hover:bg-background hover:text-foreground transition-colors duration-500 animate-scroll-hint-up"
    >
      <ChevronUp className="h-5 w-5 md:h-6 md:w-6" />
    </button>
  );
}
