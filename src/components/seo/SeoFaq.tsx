"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import type { FaqItem } from "@/lib/seo";

export function SeoFaq({
  title = "Frequently asked questions",
  faqs,
  className = "",
}: {
  title?: string;
  faqs: FaqItem[];
  className?: string;
}) {
  const [open, setOpen] = useState<number | null>(null);

  if (!faqs.length) return null;

  return (
    <section className={className} aria-labelledby="seo-faq-heading">
      <h2 id="seo-faq-heading" className="font-display text-3xl md:text-4xl mb-8">
        {title}
      </h2>
      <div className="divide-y divide-border border-t border-border">
        {faqs.map((f, i) => (
          <div key={f.question}>
            <button
              type="button"
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center justify-between gap-4 py-4 md:py-5 text-left min-h-12"
              aria-expanded={open === i}
            >
              <span className="font-display text-lg md:text-xl pr-4">{f.question}</span>
              {open === i ? (
                <Minus className="h-5 w-5 shrink-0 text-primary" />
              ) : (
                <Plus className="h-5 w-5 shrink-0 text-primary" />
              )}
            </button>
            {open === i && (
              <p className="pb-5 -mt-1 text-foreground/75 leading-relaxed max-w-3xl">{f.answer}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
