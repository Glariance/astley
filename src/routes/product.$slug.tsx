import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { productBySlug, productsByCategory, formatPrice, categoryBySlug, productGallery, type Product } from "@/lib/catalog";
import { whatsappLink } from "@/lib/site";
import { Heart, MessageCircle, Truck, Shield, RefreshCw, Share2, ChevronRight, Ruler, MapPin, Maximize2, ZoomIn, X } from "lucide-react";
import { useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Dialog, DialogClose, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useCart } from "@/lib/cart";
import { toast } from "sonner";
import { useWishlist } from "@/lib/wishlist";


function DetailRow({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-border pb-2">
      <span className="text-muted-foreground">{k}</span>
      <span className="text-foreground text-right">{v}</span>
    </div>
  );
}

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const p = productBySlug(params.slug);
    if (!p) throw notFound();
    const cat = categoryBySlug(p.category);
    const related = productsByCategory(p.category).filter(x => x.slug !== p.slug).slice(0, 4);
    return { product: p, category: cat, related };
  },
  head: ({ loaderData }) => ({
    meta: loaderData ? [
      { title: `${loaderData.product.name} — Astley Home Interiors` },
      { name: "description", content: loaderData.product.description },
      { property: "og:title", content: loaderData.product.name },
      { property: "og:description", content: loaderData.product.description },
      { property: "og:image", content: loaderData.product.image },
      { property: "og:type", content: "product" },
      { property: "og:url", content: `/product/${loaderData.product.slug}` },
    ] : [],
    links: loaderData ? [{ rel: "canonical", href: `/product/${loaderData.product.slug}` }] : [],
    scripts: loaderData ? [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Product",
        name: loaderData.product.name,
        sku: loaderData.product.sku,
        description: loaderData.product.description,
        image: loaderData.product.image,
        brand: { "@type": "Brand", name: "Astley Home Interiors" },
        offers: {
          "@type": "Offer",
          priceCurrency: "GBP",
          price: (loaderData.product.salePrice ?? loaderData.product.price),
          availability: "https://schema.org/InStock",
        },
      }),
    }] : [],
  }),
  errorComponent: ({ error }) => <div className="p-12 text-center text-muted-foreground">{error.message}</div>,
  notFoundComponent: () => (
    <div className="px-6 py-24 max-w-xl mx-auto text-center">
      <h1 className="font-display text-4xl">Product not found</h1>
      <Link to="/shop" className="inline-block mt-6 text-primary story-link">Return to shop</Link>
    </div>
  ),
  component: ProductPage,
});

function ProductPage() {
  const { product, category, related } = Route.useLoaderData();
  const [tab, setTab] = useState<"desc" | "specs" | "delivery">("desc");
  const [color, setColor] = useState(product.colors[0]);
  const [size, setSize] = useState(product.sizes?.[0]);
  const [panel, setPanel] = useState<null | "dimensions" | "delivery" | "store" | "fit">(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const gallery = productGallery(product);
  const [activeImage, setActiveImage] = useState(0);
  const { add } = useCart();
  const navigate = useNavigate();
  const wishlist = useWishlist();
  const wished = wishlist.has(product.slug);

  const handleAdd = () => {
    add(product, { color, size });
    toast.success(`${product.name} added to cart`);
  };
  const handleBuyNow = () => {
    add(product, { color, size });
    navigate({ to: "/checkout" });
  };

  const panels = [
    { id: "dimensions" as const, label: "Dimensions & Details", icon: Ruler },
    { id: "delivery" as const, label: "Delivery", icon: Truck },
    { id: "store" as const, label: "See in store", icon: MapPin },
    { id: "fit" as const, label: "Will it fit?", icon: Maximize2 },
  ];

  return (
    <>
      <div className="px-6 lg:px-12 max-w-screen-2xl mx-auto pt-8 text-xs text-muted-foreground">
        <nav className="uppercase tracking-[0.2em]">
          <Link to="/" className="hover:text-primary">Home</Link> · <Link to="/shop" className="hover:text-primary">Shop</Link>
          {category && <> · <Link to="/category/$slug" params={{ slug: category.slug }} className="hover:text-primary">{category.name}</Link></>}
        </nav>
      </div>

      <section className="px-6 lg:px-12 py-10 max-w-screen-2xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-16">
        <div className="space-y-4">
          <button
            type="button"
            onClick={() => { setLightboxIndex(activeImage); setLightboxOpen(true); }}
            className="relative w-full aspect-square bg-cream overflow-hidden group cursor-pointer"
            aria-label="View larger image"
          >
            <img src={gallery[activeImage]} alt={product.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <span className="absolute top-4 right-4 p-2 bg-background/90 backdrop-blur-sm rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
              <ZoomIn className="h-4 w-4 text-foreground" />
            </span>
          </button>
          <div className="grid grid-cols-4 gap-3">
            {gallery.map((src, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActiveImage(i)}
                onDoubleClick={() => { setLightboxIndex(i); setLightboxOpen(true); }}
                className={`aspect-square bg-cream overflow-hidden cursor-pointer group relative border-2 transition-colors ${activeImage === i ? "border-primary" : "border-transparent hover:border-primary/40"}`}
                aria-label={`View image ${i + 1}`}
              >
                <img src={src} alt="" className="h-full w-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" />
              </button>
            ))}
          </div>
        </div>

        <div>
          {product.badge && <span className="text-xs uppercase tracking-[0.25em] text-primary">{product.badge}</span>}
          <h1 className="mt-3 font-display text-4xl md:text-5xl">{product.name}</h1>
          <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">SKU {product.sku}</p>

          <div className="mt-6 flex items-baseline gap-3">
            <span className="text-3xl text-primary font-medium">{formatPrice(product)}</span>
            {product.salePrice && <span className="text-lg text-muted-foreground line-through">{product.currency}{product.price.toLocaleString()}</span>}
          </div>

          <p className="mt-6 text-foreground/80 leading-relaxed">{product.description}</p>

          <div className="mt-8">
            <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">Colour — <span className="text-foreground">{color}</span></div>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((c: string) => (
                <button key={c} onClick={() => setColor(c)} className={`px-4 py-2 border text-sm transition-colors ${color === c ? "border-primary text-primary" : "border-border hover:border-primary"}`}>{c}</button>
              ))}
            </div>
          </div>

          {product.sizes && (
            <div className="mt-6">
              <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">Size — <span className="text-foreground">{size}</span></div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s: string) => (
                  <button key={s} onClick={() => setSize(s)} className={`px-4 py-2 border text-sm transition-colors ${size === s ? "border-primary text-primary" : "border-border hover:border-primary"}`}>{s}</button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-10 grid grid-cols-2 gap-3">
            <button onClick={handleAdd} className="btn-cta px-4 py-4 text-sm uppercase tracking-[0.2em]">Add to cart</button>
            <button onClick={handleBuyNow} className="border border-foreground py-4 text-sm uppercase tracking-[0.2em] hover:bg-foreground hover:text-background transition-colors">Buy now</button>
            <a href={whatsappLink(`Hello, I'd like to enquire about the ${product.name} (${product.sku}).`)} target="_blank" rel="noopener noreferrer" className="col-span-2 flex items-center justify-center gap-2 border border-border py-3 text-sm hover:border-primary hover:text-primary transition-colors">
              <MessageCircle className="h-4 w-4" /> WhatsApp enquiry
            </a>
            <button
              type="button"
              onClick={() => { wishlist.toggle(product); toast.success(wished ? "Removed from wishlist" : "Added to wishlist"); }}
              className={`flex items-center justify-center gap-2 text-sm py-2 transition-colors ${wished ? "text-primary" : "text-muted-foreground hover:text-primary"}`}
            >
              <Heart className={`h-4 w-4 ${wished ? "fill-current" : ""}`} /> {wished ? "Saved" : "Wishlist"}
            </button>
            <button className="flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-primary py-2"><Share2 className="h-4 w-4" /> Share</button>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 text-xs">
            <div className="flex flex-col items-center text-center gap-2 p-4 bg-cream"><Truck className="h-5 w-5 text-primary" />{product.delivery}</div>
            <div className="flex flex-col items-center text-center gap-2 p-4 bg-cream"><Shield className="h-5 w-5 text-primary" />{product.warranty}</div>
            <div className="flex flex-col items-center text-center gap-2 p-4 bg-cream"><RefreshCw className="h-5 w-5 text-primary" />30-day returns</div>
          </div>

          <div className="mt-12">
            <div className="flex gap-8 border-b border-border overflow-x-auto">
              {([["desc","Description"],["specs","Specifications"],["delivery","Delivery & Warranty"]] as const).map(([id,label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={`shrink-0 rounded-none pb-3 -mb-px border-b-2 text-sm font-medium transition-colors ${
                    tab === id
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground hover:text-primary"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="mt-6 text-sm text-foreground/80 leading-relaxed">
              {tab === "desc" && <p>{product.description}</p>}
              {tab === "specs" && (
                <ul className="space-y-2">
                  <li><strong>Material:</strong> {product.material}</li>
                  {product.fabric && <li><strong>Fabric:</strong> {product.fabric}</li>}
                  <li><strong>Colours:</strong> {product.colors.join(", ")}</li>
                  {product.sizes && <li><strong>Sizes:</strong> {product.sizes.join(", ")}</li>}
                </ul>
              )}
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
                className="w-full flex items-center gap-4 py-4 border-b border-border text-left rounded-none group hover:bg-cream/60 transition-colors"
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
              <div className="mt-4 aspect-[4/3] bg-cream overflow-hidden rounded-sm">
                <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
              </div>
              <div className="mt-6 space-y-4 text-sm">
                <DetailRow k="Material" v={product.material} />
                {product.fabric && <DetailRow k="Fabric" v={product.fabric} />}
                <DetailRow k="Colours" v={product.colors.join(", ")} />
                {product.sizes && <DetailRow k="Sizes" v={product.sizes.join(", ")} />}
                <DetailRow k="SKU" v={product.sku} />
                <div className="pt-4 border-t border-border space-y-2 text-foreground/80">
                  <p><strong>Width:</strong> 220 cm</p>
                  <p><strong>Depth:</strong> 95 cm</p>
                  <p><strong>Height:</strong> 82 cm</p>
                  <p><strong>Seat height:</strong> 45 cm</p>
                  <p><strong>Weight:</strong> 78 kg</p>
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

      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent
          showCloseButton={false}
          className="z-[100] max-w-[95vw] max-h-[95vh] p-0 border-none bg-transparent shadow-none overflow-visible"
          aria-describedby="lightbox-description"
        >
          <DialogTitle className="sr-only">{product.name}</DialogTitle>
          <DialogDescription id="lightbox-description" className="sr-only">Enlarged product image</DialogDescription>
          <div className="relative flex items-center justify-center w-full">
            <div className="relative inline-block max-w-[90vw] max-h-[85vh]">
              <img
                src={gallery[lightboxIndex]}
                alt={product.name}
                className="block max-h-[85vh] max-w-[90vw] object-contain rounded-sm shadow-2xl"
              />
              <DialogClose
                className="absolute top-3 right-3 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-border/40 bg-background/95 text-foreground shadow-lg backdrop-blur-sm transition-colors hover:bg-background"
                aria-label="Close image"
              >
                <X className="h-5 w-5" />
              </DialogClose>
            </div>
            <button
              type="button"
              onClick={() => setLightboxIndex((prev) => (prev > 0 ? prev - 1 : gallery.length - 1))}
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-border/40 bg-background/90 text-foreground shadow-lg backdrop-blur-sm transition-colors hover:bg-background"
              aria-label="Previous image"
            >
              <ChevronRight className="h-5 w-5 rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => setLightboxIndex((prev) => (prev < gallery.length - 1 ? prev + 1 : 0))}
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-border/40 bg-background/90 text-foreground shadow-lg backdrop-blur-sm transition-colors hover:bg-background"
              aria-label="Next image"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-background/90 backdrop-blur-sm px-4 py-2 rounded-full">
            {gallery.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setLightboxIndex(i)}
                className={`w-2 h-2 rounded-full transition-colors ${lightboxIndex === i ? "bg-primary" : "bg-muted-foreground/40 hover:bg-muted-foreground"}`}
                aria-label={`Go to image ${i + 1}`}
              />
            ))}
          </div>
        </DialogContent>
      </Dialog>

      {related.length > 0 && (
        <section className="bg-cream py-20">
          <div className="px-6 lg:px-12 max-w-screen-2xl mx-auto">
            <h2 className="font-display text-3xl md:text-4xl mb-10">You may also like</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {related.map((p: Product) => <ProductCard key={p.slug} p={p} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}