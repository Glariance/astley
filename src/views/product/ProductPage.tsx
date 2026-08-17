"use client";
import { useRouter } from "next/navigation";
import { formatPrice, colorSwatch, type Product, type Category } from "@/lib/catalog";
import { whatsappLink } from "@/lib/site";
import type { ProductSeo } from "@/lib/seo-content";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { SeoFaq } from "@/components/seo/SeoFaq";
import { InternalLinks } from "@/components/seo/InternalLinks";
import { CollapsibleText } from "@/components/mobile/CollapsibleText";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductSpecsHighlight } from "@/components/product/ProductSpecsHighlight";
import { Heart, MessageCircle, Truck, Shield, RefreshCw, Share2, ChevronRight, Ruler, MapPin, Maximize2 } from "lucide-react";
import { useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { useCart } from "@/lib/cart";
import { toast } from "sonner";
import { useWishlist } from "@/lib/wishlist";
import { formatDimensions } from "@/lib/catalog";


function DetailRow({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-border pb-2">
      <span className="text-muted-foreground">{k}</span>
      <span className="text-foreground text-right">{v}</span>
    </div>
  );
}


export default function ProductPage({
  product,
  category,
  related,
  seo,
}: {
  product: Product;
  category: Category | undefined;
  related: Product[];
  seo: ProductSeo;
}) {
  const [tab, setTab] = useState<"desc" | "specs" | "care" | "delivery">("desc");
  const [color, setColor] = useState(product.colors[0]);
  const [size, setSize] = useState(product.sizes?.[0]);
  const [panel, setPanel] = useState<null | "dimensions" | "delivery" | "store" | "fit">(null);
  const { add } = useCart();
  const router = useRouter();
  const wishlist = useWishlist();
  const wished = wishlist.has(product.slug);

  const handleAdd = () => {
    add(product, { color, size });
    toast.success(`${product.name} added to cart`);
  };
  const handleBuyNow = () => {
    add(product, { color, size });
    router.push("/checkout");
  };

  const panels = [
    { id: "dimensions" as const, label: "Dimensions & Details", icon: Ruler },
    { id: "delivery" as const, label: "Delivery", icon: Truck },
    { id: "store" as const, label: "See in store", icon: MapPin },
    { id: "fit" as const, label: "Will it fit?", icon: Maximize2 },
  ];

  return (
    <>
      <div className="px-5 md:px-6 lg:px-12 max-w-screen-2xl mx-auto pt-20 md:pt-24">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Shop", href: "/shop" },
            ...(category ? [{ label: category.name, href: `/category/${category.slug}` }] : []),
            { label: product.name },
          ]}
        />
      </div>

      <section className="px-5 md:px-6 lg:px-12 py-8 md:py-10 max-w-screen-2xl mx-auto grid lg:grid-cols-2 gap-8 lg:gap-16">
        <ProductGallery product={product} dimensions={product.dimensions} />

        <div>
          {product.badge && <span className="text-xs uppercase tracking-[0.25em] text-primary">{product.badge}</span>}
          <h1 className="mt-3 font-display text-3xl md:text-5xl">{product.name}</h1>
          <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">SKU {product.sku}</p>
          <p className="mt-3 text-sm text-foreground/70">
            <Ruler className="inline h-3.5 w-3.5 mr-1.5 -mt-0.5 text-primary" />
            {formatDimensions(product.dimensions)}
          </p>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="text-3xl text-primary font-medium">{formatPrice(product)}</span>
            {product.salePrice && <span className="text-lg text-muted-foreground line-through">{product.currency}{product.price.toLocaleString()}</span>}
          </div>

          <ProductSpecsHighlight product={product} />

          <p className="mt-8 text-foreground/80 leading-relaxed text-base">{product.description}</p>
          <CollapsibleText className="mt-3 text-foreground/70 leading-relaxed text-sm">
            <p>{seo.seoDescription}</p>
          </CollapsibleText>

          <div className="mt-8">
            <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">
              Colour — <span className="text-foreground">{color}</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {product.colors.map((c: string) => {
                const swatch = colorSwatch(c);
                const isGradient = swatch.startsWith("linear");
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setColor(c)}
                    title={c}
                    aria-label={`Colour ${c}`}
                    className={`relative h-11 w-11 rounded-full border-2 transition-all ${
                      color === c ? "border-primary scale-110 shadow-md" : "border-border hover:border-primary/50"
                    }`}
                    style={isGradient ? { background: swatch } : { backgroundColor: swatch }}
                  >
                    {color === c && (
                      <span className="absolute inset-0 rounded-full ring-2 ring-offset-2 ring-primary ring-offset-background" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {product.sizes && (
            <div className="mt-6">
              <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">Size — <span className="text-foreground">{size}</span></div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s: string) => (
                  <button key={s} onClick={() => setSize(s)} className={`min-h-11 px-4 py-2 border text-sm transition-colors ${size === s ? "border-primary text-primary" : "border-border hover:border-primary"}`}>{s}</button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-10 grid grid-cols-2 gap-3">
            <button onClick={handleAdd} className="btn-cta px-4 py-4 text-sm uppercase tracking-[0.2em] min-h-[3.25rem]">Add to cart</button>
            <button onClick={handleBuyNow} className="border border-foreground py-4 text-sm uppercase tracking-[0.2em] hover:bg-foreground hover:text-background transition-colors min-h-[3.25rem]">Buy now</button>
            <a href={whatsappLink(`Hello, I'd like to enquire about the ${product.name} (${product.sku}).`)} target="_blank" rel="noopener noreferrer" className="col-span-2 flex items-center justify-center gap-2 border border-border py-3.5 text-sm hover:border-primary hover:text-primary transition-colors min-h-12">
              <MessageCircle className="h-4 w-4" /> WhatsApp enquiry
            </a>
            <button
              type="button"
              onClick={() => { wishlist.toggle(product); toast.success(wished ? "Removed from wishlist" : "Added to wishlist"); }}
              className={`flex items-center justify-center gap-2 text-sm py-3 min-h-11 transition-colors ${wished ? "text-primary" : "text-muted-foreground hover:text-primary"}`}
            >
              <Heart className={`h-4 w-4 ${wished ? "fill-current" : ""}`} /> {wished ? "Saved" : "Wishlist"}
            </button>
            <button type="button" className="flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-primary py-3 min-h-11"><Share2 className="h-4 w-4" /> Share</button>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3 text-xs">
            <div className="flex flex-col items-center text-center gap-2 p-4 bg-cream"><Truck className="h-5 w-5 text-primary" />{product.delivery}</div>
            <div className="flex flex-col items-center text-center gap-2 p-4 bg-cream"><Shield className="h-5 w-5 text-primary" />{product.warranty}</div>
            <div className="flex flex-col items-center text-center gap-2 p-4 bg-cream"><RefreshCw className="h-5 w-5 text-primary" />30-day returns</div>
          </div>

          <div className="mt-10">
            <div className="flex gap-6 border-b border-border overflow-x-auto">
              {([["desc","Overview"],["specs","Specifications"],["care","Care"],["delivery","Delivery"]] as const).map(([id,label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={`shrink-0 rounded-none pb-3 -mb-px border-b-2 text-sm font-medium transition-colors min-h-11 ${
                    tab === id ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-primary"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="mt-6 text-sm text-foreground/80 leading-relaxed">
              {tab === "desc" && <p>{product.description}</p>}
              {tab === "specs" && (
                <div className="space-y-3">
                  <p><strong>Dimensions:</strong> {formatDimensions(product.dimensions)}</p>
                  {product.dimensions.seatHeightCm && <p><strong>Seat height:</strong> {product.dimensions.seatHeightCm} cm</p>}
                  {product.dimensions.weightKg && <p><strong>Weight:</strong> {product.dimensions.weightKg} kg</p>}
                  <p><strong>Material:</strong> {product.material}</p>
                  {product.fabric && <p><strong>Fabric / finish:</strong> {product.fabric}</p>}
                  <p><strong>Colours:</strong> {product.colors.join(", ")}</p>
                  {product.sizes && <p><strong>Sizes:</strong> {product.sizes.join(", ")}</p>}
                </div>
              )}
              {tab === "care" && <p>{product.careInstructions}</p>}
              {tab === "delivery" && (
                <p><strong>Lead time:</strong> {product.delivery}. White-glove two-person delivery & install across the UK. International shipping arranged on request. <strong>Warranty:</strong> {product.warranty}.</p>
              )}
            </div>
          </div>

          <div className="mt-10 border-t border-border">
            {panels.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setPanel(id)}
                className="w-full flex items-center gap-4 py-4 border-b border-border text-left rounded-none group hover:bg-cream/60 transition-colors min-h-14"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="flex-1 min-w-0 text-sm font-medium">{label}</span>
                <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary transition-colors" />
              </button>
            ))}
          </div>
        </div>
      </section>

      <Sheet open={panel !== null} onOpenChange={(o) => !o && setPanel(null)}>
        <SheetContent side="right" className="w-full sm:max-w-md overflow-y-auto">
          {panel === "dimensions" && (
            <>
              <SheetHeader>
                <SheetTitle className="font-display text-2xl">Dimensions & Details</SheetTitle>
                <SheetDescription>Full specifications for the {product.name}.</SheetDescription>
              </SheetHeader>
              <div className="mt-6 space-y-4 text-sm">
                <DetailRow k="Overall" v={formatDimensions(product.dimensions)} />
                {product.dimensions.seatHeightCm && <DetailRow k="Seat height" v={`${product.dimensions.seatHeightCm} cm`} />}
                {product.dimensions.weightKg && <DetailRow k="Weight" v={`${product.dimensions.weightKg} kg`} />}
                <DetailRow k="Material" v={product.material} />
                {product.fabric && <DetailRow k="Fabric" v={product.fabric} />}
                <DetailRow k="Colours" v={product.colors.join(", ")} />
                {product.sizes && <DetailRow k="Sizes" v={product.sizes.join(", ")} />}
                <DetailRow k="SKU" v={product.sku} />
                <div className="pt-4 border-t border-border">
                  <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">Care</p>
                  <p className="text-foreground/80 leading-relaxed">{product.careInstructions}</p>
                </div>
              </div>
            </>
          )}
          {panel === "delivery" && (
            <>
              <SheetHeader>
                <SheetTitle className="font-display text-2xl">Delivery</SheetTitle>
                <SheetDescription>How and when your order arrives.</SheetDescription>
              </SheetHeader>
              <div className="mt-6 space-y-4 text-sm text-foreground/80 leading-relaxed">
                <p><strong>Lead time:</strong> {product.delivery}</p>
                <p>White-glove two-person delivery & in-room placement across mainland UK.</p>
                <p>All packaging is removed and recycled. International shipping is arranged on request — please contact us for a quote.</p>
                <p><strong>Warranty:</strong> {product.warranty}</p>
              </div>
            </>
          )}
          {panel === "store" && (
            <>
              <SheetHeader>
                <SheetTitle className="font-display text-2xl">See in store</SheetTitle>
                <SheetDescription>Visit one of our showrooms to view this piece in person.</SheetDescription>
              </SheetHeader>
              <div className="mt-6 space-y-4 text-sm">
                {["London — Pimlico Road", "Manchester — Deansgate", "Edinburgh — George Street"].map((s) => (
                  <div key={s} className="p-4 border border-border hover:border-primary transition-colors">
                    <p className="font-medium">{s}</p>
                    <p className="text-muted-foreground text-xs mt-1">Open daily 10am – 6pm</p>
                  </div>
                ))}
                <a href={whatsappLink(`I'd like to book a viewing for ${product.name}.`)} target="_blank" rel="noopener noreferrer" className="block text-center mt-4 btn-cta px-4 py-3 text-sm uppercase tracking-[0.2em]">Book a viewing</a>
              </div>
            </>
          )}
          {panel === "fit" && (
            <>
              <SheetHeader>
                <SheetTitle className="font-display text-2xl">Will it fit?</SheetTitle>
                <SheetDescription>Measure twice, deliver once.</SheetDescription>
              </SheetHeader>
              <div className="mt-6 space-y-4 text-sm text-foreground/80 leading-relaxed">
                <p>Overall footprint: <strong>{formatDimensions(product.dimensions)}</strong></p>
                <p>Before ordering, please check the route to your room — doorways, stairwells, lifts and tight turns.</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Minimum doorway width: 90 cm</li>
                  <li>Minimum lift depth: 110 cm</li>
                  <li>Stair-turn clearance: 100 cm</li>
                </ul>
                <p>Our delivery team can advise on access — get in touch and we'll help.</p>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>

      <section className="px-5 md:px-6 lg:px-12 py-12 md:py-16 max-w-screen-2xl mx-auto border-t border-border">
        <SeoFaq title={`About the ${product.name}`} faqs={seo.faqs} />
        <InternalLinks
          title="Helpful links"
          links={[
            ...(category ? [{ href: `/category/${category.slug}`, label: `All ${category.name}` }] : []),
            { href: "/custom-orders", label: "Bespoke commissions" },
            { href: "/care-guide", label: "Care guide" },
            { href: "/shipping", label: "Shipping" },
            { href: "/faq", label: "FAQ" },
            { href: "/contact", label: "Contact atelier" },
          ]}
        />
      </section>

      {related.length > 0 && (
        <section className="bg-cream py-16 md:py-20">
          <div className="px-5 md:px-6 lg:px-12 max-w-screen-2xl mx-auto">
            <h2 className="font-display text-3xl md:text-4xl mb-10">You may also like</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
              {related.map((p: Product) => <ProductCard key={p.slug} p={p} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
