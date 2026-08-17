import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Award, Compass, Hammer, Truck, Star, MapPin, Phone, Instagram, Sparkles, Leaf, Ruler, Palette, Send } from "lucide-react";
import { TestimonialSlider } from "@/components/TestimonialSlider";
import hero from "@/assets/hero-living.jpg";
import craft from "@/assets/craftsmanship.jpg";
import { CATEGORIES, PRODUCTS } from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";
import { whatsappLink } from "@/lib/site";
import { POSTS } from "@/lib/posts";
import sofa from "@/assets/cat-sofa.jpg";
import bed from "@/assets/cat-bed.jpg";
import dining from "@/assets/cat-dining.jpg";
import chair from "@/assets/cat-chair.jpg";
import { HeroSlider } from "@/components/HeroSlider";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Astley Home Interiors — Bespoke Luxury Furniture & Interiors" },
      { name: "description", content: "Discover bespoke sofas, beds and dining handcrafted in our London atelier. Premium materials, made to measure, delivered worldwide." },
      { property: "og:title", content: "Astley Home Interiors — Bespoke Luxury Furniture" },
      { property: "og:description", content: "Hand-crafted furniture and interior design. Made to last generations." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  const bestSellers = PRODUCTS.filter(p => p.bestSeller);
  const newArrivals = PRODUCTS.filter(p => p.newArrival);
  const journal = POSTS.slice(0, 3);
  const lookbook = [hero, sofa, dining, bed, chair, craft];

  return (
    <>
      {/* HERO SLIDER */}
      <HeroSlider />

      {/* CATEGORIES */}
      <section className="px-6 lg:px-12 py-24 max-w-screen-2xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="text-sm uppercase tracking-[0.3em] text-primary">Collections</span>
            <h2 className="mt-3 font-display text-4xl md:text-5xl text-balance">Shop by category</h2>
          </div>
          <Link to="/shop" className="hidden md:inline-flex story-link text-base">View all</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {CATEGORIES.slice(0, 8).map(c => (
            <Link key={c.slug} to="/category/$slug" params={{ slug: c.slug }} className="group relative overflow-hidden aspect-[3/4] bg-cream">
              <img src={c.image} alt={c.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="font-display text-2xl text-background">{c.name}</h3>
                <span className="mt-1 inline-flex items-center gap-1 text-sm uppercase tracking-[0.2em] text-secondary">
                  Discover <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* STATS / BRAND BAR */}
      <section className="bg-ink text-background">
        <div className="px-6 lg:px-12 py-14 max-w-screen-2xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
          {[
            { k: "25+", v: "Years of craft" },
            { k: "12k", v: "Pieces delivered" },
            { k: "40+", v: "Countries shipped" },
            { k: "98%", v: "Client satisfaction" },
          ].map(s => (
            <div key={s.v}>
              <div className="font-display text-4xl md:text-5xl text-secondary">{s.k}</div>
              <div className="mt-2 text-sm uppercase tracking-[0.3em] text-background/70">{s.v}</div>
            </div>
          ))}
        </div>
      </section>

      {/* BEST SELLERS */}
      <section className="bg-cream py-24">
        <div className="px-6 lg:px-12 max-w-screen-2xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="text-sm uppercase tracking-[0.3em] text-primary">Most Loved</span>
              <h2 className="mt-3 font-display text-4xl md:text-5xl">Best sellers</h2>
            </div>
            <Link to="/shop" className="hidden md:inline-flex story-link text-base">Shop all</Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {bestSellers.map(p => <ProductCard key={p.slug} p={p} />)}
          </div>
        </div>
      </section>

      {/* BESPOKE / CRAFT */}
      <section className="grid md:grid-cols-2 items-stretch">
        <div className="relative aspect-[4/3] md:aspect-auto">
          <img src={craft} alt="Master craftsman finishing solid walnut tabletop" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        </div>
        <div className="bg-ink text-background px-6 lg:px-16 py-20 flex flex-col justify-center">
          <span className="text-sm uppercase tracking-[0.3em] text-secondary">Bespoke Atelier</span>
          <h2 className="mt-4 font-display text-4xl md:text-5xl text-balance">A piece made for the way you live.</h2>
          <p className="mt-6 text-background/75 leading-relaxed max-w-md text-lg">
            From a single dimension change to a one-of-a-kind commission, our atelier crafts furniture to your exact specification — fabric, finish, form and feel.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/services" className="btn-cta px-8 py-5 text-base uppercase tracking-[0.2em] inline-flex items-center gap-2">Start a commission <ArrowRight className="h-5 w-5" /></Link>
            <a href={whatsappLink("I'd like to discuss a bespoke commission with Astley.")} target="_blank" rel="noopener noreferrer" className="border border-background/60 px-8 py-5 text-base uppercase tracking-[0.2em] hover:bg-background hover:text-foreground transition-colors">Chat on WhatsApp</a>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="px-6 lg:px-12 py-24 max-w-screen-2xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm uppercase tracking-[0.3em] text-primary">How we work</span>
          <h2 className="mt-3 font-display text-4xl md:text-5xl">A considered process, end to end.</h2>
        </div>
        <div className="grid md:grid-cols-4 gap-8">
          {[
            { n: "01", t: "Consult", d: "An in-person or virtual brief with our design team to understand brief, space and lifestyle." },
            { n: "02", t: "Design", d: "Mood boards, fabric swatches, scaled drawings — refined together until the piece is yours." },
            { n: "03", t: "Craft", d: "Hand-built in our London atelier by master makers using kiln-dried hardwoods and natural fillings." },
            { n: "04", t: "Deliver", d: "White-glove two-person delivery, placement and installation in your home, worldwide." },
          ].map(s => (
            <div key={s.n} className="border-t border-border pt-6">
              <div className="text-sm uppercase tracking-[0.3em] text-primary">{s.n}</div>
              <h3 className="mt-4 font-display text-3xl">{s.t}</h3>
              <p className="mt-3 text-base text-muted-foreground leading-relaxed">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section className="px-6 lg:px-12 py-24 max-w-screen-2xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="text-sm uppercase tracking-[0.3em] text-primary">Just In</span>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">New arrivals</h2>
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {newArrivals.map(p => <ProductCard key={p.slug} p={p} />)}
        </div>
      </section>

      {/* MATERIALS & FINISHES */}
      <section className="bg-cream py-24">
        <div className="px-6 lg:px-12 max-w-screen-2xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="text-sm uppercase tracking-[0.3em] text-primary">Materials</span>
              <h2 className="mt-3 font-display text-4xl md:text-5xl">Honest materials, finished by hand.</h2>
            </div>
            <Link to="/care-guide" className="hidden md:inline-flex story-link text-base">Care guide</Link>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: Leaf, t: "Solid hardwoods", d: "FSC-certified walnut, oak and ash, kiln-dried for stability." },
              { icon: Palette, t: "Natural fabrics", d: "Belgian linen, Italian bouclé and full-grain leathers." },
              { icon: Ruler, t: "Made to measure", d: "Any dimension, any fabric — engineered to your space." },
              { icon: Sparkles, t: "Hand finishes", d: "Oil and wax finishes raised through twelve coats by hand." },
            ].map(m => (
              <div key={m.t} className="bg-background p-8 hover-lift">
                <m.icon className="h-7 w-7 text-primary" />
                <h3 className="mt-5 font-display text-2xl">{m.t}</h3>
                <p className="mt-2 text-base text-muted-foreground leading-relaxed">{m.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOOKBOOK */}
      <section className="px-6 lg:px-12 py-24 max-w-screen-2xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="text-sm uppercase tracking-[0.3em] text-primary">Lookbook</span>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">Inside our interiors.</h2>
          </div>
          <Link to="/gallery" className="hidden md:inline-flex story-link text-base">Explore the gallery</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {lookbook.map((src, i) => (
            <Link
              key={i}
              to="/gallery"
              className={`relative overflow-hidden group ${i === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-square"}`}
            >
              <img src={src} alt={`Astley interior ${i + 1}`} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/20 transition-colors" />
            </Link>
          ))}
        </div>
      </section>

      {/* INTERIOR DESIGN SERVICE */}
      <section className="grid md:grid-cols-2 items-stretch">
        <div className="bg-cream px-6 lg:px-16 py-20 flex flex-col justify-center order-2 md:order-1">
          <span className="text-sm uppercase tracking-[0.3em] text-primary">Interior Design Studio</span>
          <h2 className="mt-4 font-display text-4xl md:text-5xl text-balance">From a single room to a whole residence.</h2>
          <p className="mt-6 text-muted-foreground leading-relaxed max-w-md text-lg">
            Our in-house studio offers full-service interior design — concept, sourcing, joinery and styling — for private homes, yachts and boutique hospitality.
          </p>
          <ul className="mt-6 space-y-2 text-base text-muted-foreground">
            <li>• Concept & space planning</li>
            <li>• Material & fabric sourcing</li>
            <li>• Bespoke joinery & furniture</li>
            <li>• Project management & install</li>
          </ul>
          <div className="mt-10">
            <Link to="/services" className="btn-cta px-8 py-5 text-base uppercase tracking-[0.2em] inline-flex items-center gap-2">Discover the studio <ArrowRight className="h-5 w-5" /></Link>
          </div>
        </div>
        <div className="relative aspect-[4/3] md:aspect-auto order-1 md:order-2">
          <img src={hero} alt="Astley interior design project" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        </div>
      </section>

      {/* WHY US */}
      <section className="bg-cream py-24">
        <div className="px-6 lg:px-12 max-w-screen-2xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-sm uppercase tracking-[0.3em] text-primary">The Astley promise</span>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">Built to outlast trends.</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-10">
            {[
              { icon: Hammer, title: "Hand-crafted", text: "Made in our London atelier by master makers." },
              { icon: Award, title: "10-year warranty", text: "Structural guarantee on every frame we build." },
              { icon: Compass, title: "Made to measure", text: "Dimensions, fabric and finish — yours to define." },
              { icon: Truck, title: "White-glove delivery", text: "Two-person install, worldwide shipping." },
            ].map(f => (
              <div key={f.title} className="text-center">
                <div className="mx-auto w-14 h-14 rounded-full border border-primary/40 flex items-center justify-center text-primary">
                  <f.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-2xl">{f.title}</h3>
                <p className="mt-2 text-base text-muted-foreground leading-relaxed">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="px-6 lg:px-12 py-24 max-w-screen-xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-sm uppercase tracking-[0.3em] text-primary">Clients</span>
          <h2 className="mt-3 font-display text-4xl md:text-5xl">In their words</h2>
        </div>
        <TestimonialSlider />
      </section>

      {/* PRESS */}
      <section className="border-y border-border">
        <div className="px-6 lg:px-12 py-12 max-w-screen-2xl mx-auto">
          <div className="text-center text-sm uppercase tracking-[0.3em] text-muted-foreground mb-8">As featured in</div>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-8 items-center justify-items-center opacity-70">
            {["Vogue Living", "Architectural Digest", "Elle Decor", "House & Garden", "Wallpaper*", "FT How To Spend It"].map(n => (
              <div key={n} className="font-display text-xl md:text-2xl text-foreground/70">{n}</div>
            ))}
          </div>
        </div>
      </section>

      {/* JOURNAL */}
      <section className="px-6 lg:px-12 py-24 max-w-screen-2xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="text-sm uppercase tracking-[0.3em] text-primary">Journal</span>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">From the atelier.</h2>
          </div>
          <Link to="/blog" className="hidden md:inline-flex story-link text-base">All stories</Link>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {journal.map(p => (
            <Link key={p.slug} to="/blog/$slug" params={{ slug: p.slug }} className="group block">
              <div className="aspect-[4/3] overflow-hidden bg-cream">
                <img src={p.image} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="mt-5">
                <div className="text-sm uppercase tracking-[0.3em] text-muted-foreground">{new Date(p.date).toLocaleDateString("en-GB", { month: "long", year: "numeric" })}</div>
                <h3 className="mt-2 font-display text-3xl leading-snug group-hover:text-primary transition-colors">{p.title}</h3>
                <p className="mt-2 text-base text-muted-foreground leading-relaxed">{p.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SHOWROOM */}
      <section className="relative overflow-hidden">
        <img src={craft} alt="Astley London showroom" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-ink/70" />
        <div className="relative px-6 lg:px-12 py-24 max-w-screen-2xl mx-auto text-background">
          <div className="max-w-xl">
            <span className="text-sm uppercase tracking-[0.3em] text-secondary">Visit the atelier</span>
            <h2 className="mt-4 font-display text-4xl md:text-5xl text-balance">Experience the pieces in person.</h2>
            <p className="mt-6 text-background/80 leading-relaxed text-lg">
              Our London showroom invites you to sit, touch and feel each piece — and to meet the designers behind every commission. Private appointments available.
            </p>
            <div className="mt-8 grid sm:grid-cols-2 gap-6 text-base text-background/85">
              <div className="flex items-start gap-3"><MapPin className="h-5 w-5 text-secondary mt-0.5" /><span>12 Pimlico Road<br/>London SW1W 8NA</span></div>
              <div className="flex items-start gap-3"><Phone className="h-5 w-5 text-secondary mt-0.5" /><span>Mon–Sat, 10–18<br/>+44 (0)20 7000 0000</span></div>
            </div>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/showroom" className="btn-cta px-8 py-5 text-base uppercase tracking-[0.2em] inline-flex items-center gap-2">Book a visit <ArrowRight className="h-5 w-5" /></Link>
              <Link to="/contact" className="border border-background/60 px-8 py-5 text-base uppercase tracking-[0.2em] hover:bg-background hover:text-foreground transition-colors">Contact us</Link>
            </div>
          </div>
        </div>
      </section>

      {/* TRADE PROGRAM */}
      <section className="px-6 lg:px-12 py-24 max-w-screen-2xl mx-auto">
        <div className="grid md:grid-cols-[1.2fr_1fr] gap-12 items-center">
          <div>
            <span className="text-sm uppercase tracking-[0.3em] text-primary">Astley Trade</span>
            <h2 className="mt-3 font-display text-4xl md:text-5xl text-balance">A program for designers, architects & developers.</h2>
            <p className="mt-6 text-muted-foreground leading-relaxed max-w-xl text-lg">
              Preferential pricing, dedicated account management, CAD libraries and bespoke specification support — for the practices we partner with on residential and hospitality projects.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/trade-program" className="btn-cta px-8 py-5 text-base uppercase tracking-[0.2em]">Apply to the program</Link>
              <Link to="/custom-orders" className="story-link text-base self-center">Or start a bespoke commission</Link>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[sofa, dining, chair, bed, craft, hero].map((src, i) => (
              <div key={i} className="aspect-square overflow-hidden bg-cream">
                <img src={src} alt={`Trade project ${i+1}`} loading="lazy" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INSTAGRAM */}
      <section className="bg-cream py-20">
        <div className="px-6 lg:px-12 max-w-screen-2xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-sm uppercase tracking-[0.3em] text-primary">Follow</span>
            <h2 className="mt-3 font-display text-4xl md:text-5xl inline-flex items-center gap-3">
              <Instagram className="h-8 w-8 text-primary" /> @astleyhome
            </h2>
          </div>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-3">
            {[sofa, bed, dining, chair, craft, hero].map((src, i) => (
              <a key={i} href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="relative aspect-square overflow-hidden group">
                <img src={src} alt={`Instagram ${i+1}`} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/40 transition-colors flex items-center justify-center">
                  <Instagram className="h-6 w-6 text-background opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER / CTA */}
      <section className="relative bg-ink text-background overflow-hidden">
        <div className="px-6 lg:px-12 py-24 max-w-3xl mx-auto text-center">
          <span className="text-sm uppercase tracking-[0.3em] text-secondary">Newsletter</span>
          <h2 className="mt-4 font-display text-4xl md:text-5xl text-balance">Inside the atelier, every season.</h2>
          <p className="mt-5 text-background/70 leading-relaxed text-lg">New collections, behind-the-scenes from our workshop, and private previews — to your inbox.</p>
          <form className="mt-10 max-w-md mx-auto flex items-center border-b border-background/30 focus-within:border-secondary" onSubmit={e => e.preventDefault()}>
            <input type="email" required placeholder="your@email.com" className="flex-1 bg-transparent py-3 outline-none placeholder:text-background/40 text-base" />
            <button type="submit" aria-label="Subscribe" className="text-primary hover:text-secondary transition-colors p-2">
              <Send className="h-5 w-5" />
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
