import { PRODUCTS } from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";
import { PageHero } from "@/components/PageHero";


export default function SalePage() {
  const items = PRODUCTS.filter(p => p.salePrice);
  return (
    <>
      <PageHero eyebrow="Limited" title="Sale" sub="A curated selection at considered savings." />
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {items.length ? items.map(p => <ProductCard key={p.slug} p={p} />) : (
          <p className="col-span-full text-center text-muted-foreground py-24">No sale pieces at the moment — please check back soon.</p>
        )}
      </div>
    </>
  );
}