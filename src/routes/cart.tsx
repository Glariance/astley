import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { useCart, itemKey } from "@/lib/cart";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Your Cart — Astley" }, { name: "robots", content: "noindex" }] }),
  component: CartPage,
});

function CartPage() {
  const { items, subtotal, setQty, remove, clear } = useCart();
  const currency = items[0]?.currency ?? "£";

  return (
    <>
      <PageHero eyebrow="Your bag" title="Shopping cart" />
      <div className="max-w-screen-xl mx-auto px-6 py-16">
        {items.length === 0 ? (
          <div className="text-center py-20">
            <ShoppingBag className="h-12 w-12 mx-auto text-muted-foreground" />
            <h2 className="mt-6 font-display text-3xl">Your cart is empty</h2>
            <p className="mt-3 text-muted-foreground">Discover bespoke pieces crafted in our London atelier.</p>
            <Link to="/shop" className="mt-8 inline-block btn-cta px-8 py-3 text-sm uppercase tracking-[0.2em]">
              Browse the collection
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-[1fr_380px] gap-12">
            <div className="space-y-6">
              {items.map(i => {
                const k = itemKey(i);
                return (
                  <div key={k} className="flex gap-5 pb-6 border-b border-border">
                    <Link to="/product/$slug" params={{ slug: i.slug }} className="block w-28 h-28 md:w-32 md:h-32 bg-cream overflow-hidden shrink-0">
                      <img src={i.image} alt={i.name} className="h-full w-full object-cover" />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between gap-4">
                        <div>
                          <Link to="/product/$slug" params={{ slug: i.slug }} className="font-display text-lg hover:text-primary transition-colors">{i.name}</Link>
                          <p className="mt-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">SKU {i.sku}</p>
                          <p className="mt-1 text-sm text-muted-foreground">
                            {i.color && <span>Colour: {i.color}</span>}
                            {i.color && i.size && <span> · </span>}
                            {i.size && <span>Size: {i.size}</span>}
                          </p>
                        </div>
                        <button onClick={() => remove(k)} aria-label="Remove" className="text-muted-foreground hover:text-primary p-1">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="mt-4 flex items-center justify-between">
                        <div className="inline-flex items-center border border-border">
                          <button onClick={() => setQty(k, i.qty - 1)} className="p-2 hover:text-primary" aria-label="Decrease"><Minus className="h-3.5 w-3.5" /></button>
                          <span className="px-4 text-sm w-10 text-center">{i.qty}</span>
                          <button onClick={() => setQty(k, i.qty + 1)} className="p-2 hover:text-primary" aria-label="Increase"><Plus className="h-3.5 w-3.5" /></button>
                        </div>
                        <span className="text-primary font-medium">{i.currency}{(i.price * i.qty).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
              <div className="flex justify-between text-sm">
                <Link to="/shop" className="text-primary story-link">← Continue shopping</Link>
                <button onClick={clear} className="text-muted-foreground hover:text-primary">Clear cart</button>
              </div>
            </div>

            <aside className="bg-cream p-8 h-fit lg:sticky lg:top-32">
              <h3 className="font-display text-2xl mb-6">Order summary</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>{currency}{subtotal.toLocaleString()}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span>{subtotal >= 1500 ? "Free" : "Calculated at checkout"}</span></div>
                <div className="flex justify-between pt-3 border-t border-border text-base"><span>Total</span><span className="text-primary font-medium">{currency}{subtotal.toLocaleString()}</span></div>
              </div>
              <Link to="/checkout" className="mt-8 block text-center btn-cta px-4 py-3 text-sm uppercase tracking-[0.2em]">
                Proceed to checkout
              </Link>
              <p className="mt-4 text-xs text-muted-foreground text-center">Complimentary UK delivery on orders over £1,500.</p>
            </aside>
          </div>
        )}
      </div>
    </>
  );
}