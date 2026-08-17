import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { categoryBySlug, productsByCategory, CATEGORIES, type Product } from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";

export const Route = createFileRoute("/category/$slug")({
  loader: ({ params }) => {
    const c = categoryBySlug(params.slug);
    if (!c) throw notFound();
    return { category: c, products: productsByCategory(params.slug) };
  },
  head: ({ loaderData }) => ({
    meta: loaderData ? [
      { title: `${loaderData.category.name} — Astley Home Interiors` },
      { name: "description", content: loaderData.category.blurb },
      { property: "og:title", content: `${loaderData.category.name} — Astley` },
      { property: "og:description", content: loaderData.category.blurb },
      { property: "og:image", content: loaderData.category.image },
      { property: "og:url", content: `/category/${loaderData.category.slug}` },
    ] : [],
    links: loaderData ? [{ rel: "canonical", href: `/category/${loaderData.category.slug}` }] : [],
  }),
  errorComponent: ({ error }) => <div className="p-12 text-center text-muted-foreground">{error.message}</div>,
  notFoundComponent: () => <CategoryNotFound />,
  component: CategoryPage,
});

function CategoryNotFound() {
  return (
    <div className="px-6 py-24 max-w-xl mx-auto text-center">
      <h1 className="font-display text-4xl">Category not found</h1>
      <p className="mt-4 text-muted-foreground">It may have moved. Browse all <Link to="/shop" className="text-primary story-link">collections</Link>.</p>
    </div>
  );
}

function CategoryPage() {
  const { category, products } = Route.useLoaderData();
  return (
    <>
      <section className="relative h-[50vh] min-h-[360px] overflow-hidden">
        <img src={category.image} alt={category.name} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-ink/45" />
        <div className="relative h-full max-w-screen-2xl mx-auto px-6 lg:px-12 flex flex-col justify-end pb-14 text-background">
          <nav className="text-xs uppercase tracking-[0.25em] text-secondary mb-3">
            <Link to="/">Home</Link> · <Link to="/shop">Shop</Link> · {category.name}
          </nav>
          <h1 className="font-display text-5xl md:text-6xl">{category.name}</h1>
          <p className="mt-3 max-w-xl text-background/80">{category.blurb}</p>
        </div>
      </section>

      <div className="px-6 lg:px-12 py-16 max-w-screen-2xl mx-auto">
        {products.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-muted-foreground">New pieces in this collection arrive soon.</p>
            <Link to="/contact" className="inline-block mt-6 text-primary story-link">Enquire about a bespoke commission</Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {products.map((p: Product) => <ProductCard key={p.slug} p={p} />)}
          </div>
        )}

        <div className="mt-20 border-t border-border pt-10">
          <h2 className="text-xs uppercase tracking-[0.25em] text-primary mb-6">Explore more</h2>
          <div className="flex flex-wrap gap-3">
            {CATEGORIES.filter(c => c.slug !== category.slug).map(c => (
              <Link key={c.slug} to="/category/$slug" params={{ slug: c.slug }} className="px-4 py-2 border border-border text-sm hover:border-primary hover:text-primary transition-colors">{c.name}</Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}