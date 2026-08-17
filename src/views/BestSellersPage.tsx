import { PRODUCTS } from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";
import { PageHero } from "@/components/PageHero";


export default function BestSellersPage() {
  const items = PRODUCTS.filter(p => p.bestSeller);
  return (
    <>
      <PageHero eyebrow="Client favourites" title="Best Sellers" sub="The most-loved pieces in our atelier." />
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {items.map(p => <ProductCard key={p.slug} p={p} />)}
      </div>
    </>
  );
}