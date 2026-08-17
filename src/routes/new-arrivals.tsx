import { createFileRoute } from "@tanstack/react-router";
import { PRODUCTS } from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";
import { PageHero } from "@/components/PageHero";

export const Route = createFileRoute("/new-arrivals")({
  head: () => ({
    meta: [
      { title: "New Arrivals — Astley Home Interiors" },
      { name: "description", content: "The latest bespoke pieces from the Astley atelier." },
    ],
    links: [{ rel: "canonical", href: "/new-arrivals" }],
  }),
  component: NewArrivalsPage,
});

function NewArrivalsPage() {
  const items = PRODUCTS.filter(p => p.newArrival);
  return (
    <>
      <PageHero eyebrow="Just landed" title="New Arrivals" sub="Fresh silhouettes and finishes from the workshop." />
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {items.map(p => <ProductCard key={p.slug} p={p} />)}
      </div>
    </>
  );
}