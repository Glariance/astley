import { OptimizedImage } from "@/components/OptimizedImage";
import Link from "next/link";
import { type Product, type Category } from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { SeoFaq } from "@/components/seo/SeoFaq";
import { InternalLinks } from "@/components/seo/InternalLinks";
import { CollapsibleText } from "@/components/mobile/CollapsibleText";
import type { CategorySeo } from "@/lib/seo-content";
import { CATEGORY_INTERNAL_LINKS } from "@/lib/seo-content";

export default function CategoryPage({
  category,
  products,
  seo,
  relatedCategories,
}: {
  category: Category;
  products: Product[];
  seo: CategorySeo;
  relatedCategories: Category[];
}) {
  const internalLinks = [
    ...relatedCategories.map((c) => ({ href: `/category/${c.slug}`, label: c.name })),
    ...CATEGORY_INTERNAL_LINKS,
  ];

  return (
    <>
      <section className="relative h-[38vh] min-h-[260px] md:h-[50vh] md:min-h-[360px] overflow-hidden">
        <OptimizedImage
          src={category.image}
          alt={`${category.name} — Astley Home Interiors`}
          layout="banner"
          priority
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-ink/45" />
        <div className="relative h-full max-w-screen-2xl mx-auto px-5 md:px-6 lg:px-12 flex flex-col justify-end pb-8 md:pb-14 text-background">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Shop", href: "/shop" },
              { label: category.name },
            ]}
          />
          <h1 className="mt-3 md:mt-4 font-display text-4xl md:text-6xl">{category.name}</h1>
          <p className="mt-2 md:mt-3 max-w-xl text-background/80 text-base md:text-lg">{category.blurb}</p>
        </div>
      </section>

      <div className="px-5 md:px-6 lg:px-12 py-10 md:py-16 max-w-screen-2xl mx-auto">
        <CollapsibleText className="max-w-3xl mb-8 md:mb-14 space-y-4 text-foreground/80 leading-relaxed text-base md:text-lg">
          {seo.intro.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </CollapsibleText>

        {products.length === 0 ? (
          <div className="text-center py-12 md:py-16">
            <p className="text-muted-foreground">New pieces in this collection arrive soon.</p>
            <Link href="/contact" className="inline-block mt-6 text-primary story-link min-h-11">
              Enquire about a bespoke commission
            </Link>
          </div>
        ) : (
          <>
            <h2 className="sr-only">{category.name} products</h2>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
              {products.map((p) => (
                <ProductCard key={p.slug} p={p} />
              ))}
            </div>
          </>
        )}

        <SeoFaq
          title={`${category.name} — common questions`}
          faqs={seo.faqs}
          className="mt-12 md:mt-20 pt-8 md:pt-10 border-t border-border"
        />

        <InternalLinks title="Related collections & resources" links={internalLinks} />
      </div>
    </>
  );
}
