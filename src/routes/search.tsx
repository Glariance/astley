import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PRODUCTS } from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";
import { PageHero } from "@/components/PageHero";
import { Search as SearchIcon } from "lucide-react";

export const Route = createFileRoute("/search")({
  head: () => ({ meta: [{ title: "Search — Astley Home Interiors" }] }),
  component: SearchPage,
});

function SearchPage() {
  const [q, setQ] = useState("");
  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return [];
    return PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(term) ||
      p.category.toLowerCase().includes(term) ||
      p.material.toLowerCase().includes(term),
    );
  }, [q]);

  return (
    <>
      <PageHero eyebrow="Explore" title="Search the collection" />
      <div className="max-w-5xl mx-auto px-6 py-16">
        <div className="flex items-center border-b border-border focus-within:border-primary py-2">
          <SearchIcon className="h-4 w-4 text-muted-foreground" />
          <input
            autoFocus
            value={q}
            onChange={e => setQ(e.target.value)}
            placeholder="Search sofas, beds, fabrics…"
            className="flex-1 bg-transparent px-3 py-2 outline-none"
          />
        </div>
        {q && <p className="mt-4 text-sm text-muted-foreground">{results.length} result{results.length === 1 ? "" : "s"}</p>}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {results.map(p => <ProductCard key={p.slug} p={p} />)}
        </div>
        {!q && (
          <p className="mt-12 text-center text-muted-foreground">
            Start typing — or browse the full <Link to="/shop" className="text-primary story-link">shop</Link>.
          </p>
        )}
      </div>
    </>
  );
}