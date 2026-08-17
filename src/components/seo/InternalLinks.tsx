import Link from "next/link";
import { ArrowRight } from "lucide-react";

type LinkItem = { href: string; label: string };

export function InternalLinks({
  title = "Explore Astley",
  links,
}: {
  title?: string;
  links: readonly LinkItem[];
}) {
  return (
    <aside className="border-t border-border pt-10" aria-label={title}>
      <h2 className="text-xs uppercase tracking-[0.25em] text-primary mb-5">{title}</h2>
      <div className="flex flex-wrap gap-3">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="inline-flex items-center gap-1.5 px-4 py-2 border border-border text-sm hover:border-primary hover:text-primary transition-colors"
          >
            {link.label}
            <ArrowRight className="h-3.5 w-3.5 opacity-60" />
          </Link>
        ))}
      </div>
    </aside>
  );
}
