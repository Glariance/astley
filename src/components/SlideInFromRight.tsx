"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type SlideInFromRightProps = {
  children: ReactNode;
  className?: string;
  floatClass?: string;
};

export function SlideInFromRight({ children, className, floatClass }: SlideInFromRightProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "transition-[transform,opacity] duration-[1000ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:translate-x-0 motion-reduce:opacity-100",
        visible ? "translate-x-0 opacity-100" : "translate-x-16 md:translate-x-28 opacity-0",
        className,
      )}
    >
      <div className={cn(visible && floatClass)}>{children}</div>
    </div>
  );
}
