"use client";
import { imgSrc } from "@/lib/img";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { useCart } from "@/lib/cart";
import { useState } from "react";
import { toast } from "sonner";
import { Lock, Truck, Shield } from "lucide-react";

function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-[0.18em] text-muted-foreground mb-1.5">{label}</span>
      <input {...props} className="w-full border border-primary bg-transparent px-3 py-2.5 text-sm outline-none transition-colors" />
    </label>
  );
}

export default function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const router = useRouter();
  const [placing, setPlacing] = useState(false);
  const currency = items[0]?.currency ?? "£";
  const shipping = subtotal >= 1500 || subtotal === 0 ? 0 : 75;
  const total = subtotal + shipping;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    setPlacing(true);
    setTimeout(() => {
      clear();
      toast.success("Order placed — our studio will be in touch shortly.");
      router.push("/");
    }, 800);
  };

  return (
    <>
      <PageHero eyebrow="Secure checkout" title="Complete your order" />
      <div className="max-w-screen-xl mx-auto px-6 py-16 grid lg:grid-cols-[1fr_420px] gap-12">
        <form className="space-y-10" onSubmit={submit}>
          <section>
            <h2 className="font-display text-2xl mb-5">Contact</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Email" type="email" required />
              <Field label="Phone" type="tel" required />
            </div>
          </section>

          <section>
            <h2 className="font-display text-2xl mb-5">Delivery address</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="First name" required />
              <Field label="Last name" required />
              <div className="sm:col-span-2"><Field label="Address" required /></div>
              <div className="sm:col-span-2"><Field label="Apartment, suite (optional)" /></div>
              <Field label="City" required />
              <Field label="Postcode" required />
              <Field label="County" />
              <Field label="Country" defaultValue="United Kingdom" required />
            </div>
          </section>

          <section>
            <h2 className="font-display text-2xl mb-5">Payment</h2>
            <div className="grid gap-4">
              <Field label="Name on card" required />
              <Field label="Card number" placeholder="•••• •••• •••• ••••" inputMode="numeric" required />
              <div className="grid grid-cols-2 gap-4">
                <Field label="Expiry (MM/YY)" placeholder="MM/YY" required />
                <Field label="CVC" inputMode="numeric" required />
              </div>
            </div>
            <p className="mt-3 text-xs text-muted-foreground flex items-center gap-1.5"><Lock className="h-3 w-3" /> Encrypted & secure</p>
          </section>

          <button
            type="submit"
            disabled={items.length === 0 || placing}
            className="w-full btn-cta px-4 py-4 text-sm uppercase tracking-[0.2em] disabled:opacity-50"
          >
            {placing ? "Placing order…" : `Place order — ${currency}${total.toLocaleString()}`}
          </button>
        </form>

        <aside className="bg-cream p-8 h-fit lg:sticky lg:top-32">
          <h3 className="font-display text-xl mb-5">Order summary</h3>
          {items.length === 0 ? (
            <>
              <p className="text-sm text-muted-foreground">Your cart is currently empty.</p>
              <Link href="/shop" className="mt-6 inline-block text-primary story-link text-sm">Browse the collection →</Link>
            </>
          ) : (
            <>
              <div className="space-y-4 mb-6 max-h-80 overflow-auto pr-1">
                {items.map(i => (
                  <div key={i.slug + (i.color ?? "") + (i.size ?? "")} className="flex gap-3">
                    <div className="relative w-16 h-16 bg-background overflow-hidden shrink-0">
                      <img src={imgSrc(i.image)} alt={i.name} className="h-full w-full object-cover" />
                      <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-primary text-primary-foreground text-[10px] flex items-center justify-center">{i.qty}</span>
                    </div>
                    <div className="flex-1 min-w-0 text-sm">
                      <p className="truncate">{i.name}</p>
                      <p className="text-xs text-muted-foreground">{[i.color, i.size].filter(Boolean).join(" · ")}</p>
                    </div>
                    <span className="text-sm">{i.currency}{(i.price * i.qty).toLocaleString()}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-2 text-sm border-t border-border pt-4">
                <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>{currency}{subtotal.toLocaleString()}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span>{shipping === 0 ? "Free" : `${currency}${shipping}`}</span></div>
                <div className="flex justify-between pt-3 border-t border-border text-base"><span>Total</span><span className="text-primary font-medium">{currency}{total.toLocaleString()}</span></div>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3 text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5"><Truck className="h-3.5 w-3.5 text-primary" /> White-glove delivery</div>
                <div className="flex items-center gap-1.5"><Shield className="h-3.5 w-3.5 text-primary" /> 5-year warranty</div>
              </div>
            </>
          )}
        </aside>
      </div>
    </>
  );
}
