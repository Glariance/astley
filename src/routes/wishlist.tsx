import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { useWishlist } from "@/lib/wishlist";
import { useCart } from "@/lib/cart";
import { Button } from "@/components/ui/button";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/wishlist")({
  ssr: false,
  head: () => ({ meta: [{ title: "Wishlist — Astley" }, { name: "robots", content: "noindex" }] }),
  component: WishlistPage,
});

function WishlistPage() {
  const { items, remove, clear } = useWishlist();
  const cart = useCart();
  return (
    <>
      <PageHero eyebrow="Saved" title="Your wishlist" sub={`${items.length} saved piece${items.length === 1 ? "" : "s"}`} />
      <section className="max-w-screen-xl mx-auto px-6 lg:px-12 py-12">
        {items.length === 0 ? (
          <div className="text-center py-20">
            <Heart className="h-10 w-10 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground mb-6">Nothing saved yet.</p>
            <Button asChild><Link to="/shop">Browse the catalogue</Link></Button>
          </div>
        ) : (
          <>
            <div className="flex justify-end mb-4"><Button variant="ghost" size="sm" onClick={clear}>Clear all</Button></div>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map(i => (
                <li key={i.slug} className="border border-border p-4 flex gap-4">
                  <Link to="/product/$slug" params={{ slug: i.slug }} className="shrink-0">
                    <img src={i.image} alt={i.name} className="h-28 w-28 object-cover" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link to="/product/$slug" params={{ slug: i.slug }} className="text-sm font-medium line-clamp-2 hover:text-primary">{i.name}</Link>
                    <div className="text-xs text-muted-foreground mt-1">{i.sku}</div>
                    <div className="text-sm mt-2">{i.currency}{(i.salePrice ?? i.price).toLocaleString()}</div>
                    <div className="flex gap-2 mt-3">
                      <Button size="sm" variant="outline" onClick={() => { cart.add({ slug: i.slug, name: i.name, sku: i.sku, image: i.image, currency: i.currency, price: i.price, salePrice: i.salePrice ?? undefined } as any); toast.success("Added to cart"); }}>
                        <ShoppingCart className="h-3.5 w-3.5 mr-1" /> Add to cart
                      </Button>
                      <Button size="sm" variant="ghost" onClick={() => remove(i.slug)}><Trash2 className="h-3.5 w-3.5" /></Button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
    </>
  );
}