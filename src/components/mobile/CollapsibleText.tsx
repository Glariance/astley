"use client";

import { useState, type ReactNode } from "react";

/** Truncates long copy on mobile; full text on desktop. */
export function CollapsibleText({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={className}>
      <div className={expanded ? "" : "line-clamp-4 md:line-clamp-none"}>{children}</div>
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="mt-3 text-sm text-primary underline-offset-4 hover:underline md:hidden min-h-11"
      >
        {expanded ? "Show less" : "Read more"}
      </button>
    </div>
  );
}
