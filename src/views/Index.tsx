"use client";

import Link from "next/link";
import { useIsMobile } from "@/hooks/useIsMobile";
import { OptimizedImage } from "@/components/OptimizedImage";
import { imgSrc } from "@/lib/img";
import { ArrowRight, Award, Compass, Hammer, Truck, MapPin, Phone } from "lucide-react";
import hero from "@/assets/hero-living.webp";
import craft from "@/assets/craftsmanship.webp";
import sectionBg from "@/assets/section-bg.webp";
import sofaShowcase from "@/assets/cat-sofa.webp";
import tableSofas from "@/assets/table-sofas.webp";
import { CATEGORIES, PRODUCTS } from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";
import { whatsappLink } from "@/lib/site";
import { HeroSlider } from "@/components/HeroSlider";
import { QuoteRequestForm } from "@/components/QuoteRequestForm";
import { TestimonialSlider } from "@/components/TestimonialSlider";
import { SlideInFromRight } from "@/components/SlideInFromRight";

/** Primary categories surfaced on the homepage — full list lives on /shop */
const FEATURED_CATEGORIES = ["bespoke-sofa", "beds", "dining-tables", "arm-chairs"] as const;

export default function Index() {
  const isMobile = useIsMobile();
  const categories = CATEGORIES.filter((c) =>
    (FEATURED_CATEGORIES as readonly string[]).includes(c.slug),
  );
  const featuredProducts = PRODUCTS.filter((p) => p.bestSeller).slice(0, isMobile ? 2 : 4);
  const visibleCategories = isMobile ? categories.slice(0, 2) : categories;

  return (
    <>
      {/* 1 — Hero */}
      <HeroSlider />

      {/* 2 — Shop */}
      <section id="collections" className="scroll-mt-24 md:scroll-mt-28 px-5 md:px-6 lg:px-12 py-12 md:py-20 max-w-screen-2xl mx-auto">
        <div className="flex items-end justify-between mb-6 md:mb-10">
          <div>
            <span className="text-xs md:text-sm uppercase tracking-[0.3em] text-primary">Collections</span>
            <h2 className="mt-2 md:mt-3 font-display text-3xl md:text-5xl text-balance">Shop by category</h2>
          </div>
          <Link href="/shop" className="story-link text-sm md:text-base shrink-0">
            {isMobile ? "View all" : "View all collections"}
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
          {visibleCategories.map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              className="group relative overflow-hidden aspect-[3/4] bg-cream"
            >
              <OptimizedImage
                src={c.image}
                alt={c.name}
                layout="category"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-3 md:p-5">
                <h3 className="font-display text-lg md:text-2xl text-background">{c.name}</h3>
                <span className="mt-1 inline-flex items-center gap-1 text-xs md:text-sm uppercase tracking-[0.2em] text-secondary">
                  Discover <ArrowRight className="h-3.5 w-3.5 md:h-4 md:w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3 — Trust bar */}
      <section className="relative overflow-hidden text-background">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${imgSrc(sectionBg)})` }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-ink/65" aria-hidden />
        <div className="relative z-10 px-5 md:px-6 lg:px-12 py-8 md:py-12 max-w-screen-2xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 text-center">
          {[
            { k: "25+", v: "Years of craft" },
            { k: "12k", v: "Pieces delivered" },
            { k: "40+", v: "Countries shipped" },
            { k: "98%", v: "Client satisfaction" },
          ].map((s) => (
            <div key={s.v}>
              <div className="font-display text-3xl md:text-4xl text-secondary">{s.k}</div>
              <div className="mt-1.5 text-xs uppercase tracking-[0.3em] text-background/70">{s.v}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 4 — Featured products */}
      <section className="bg-cream py-12 md:py-20">
        <div className="px-5 md:px-6 lg:px-12 max-w-screen-2xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 md:gap-4 mb-6 md:mb-10">
            <div>
              <span className="text-xs md:text-sm uppercase tracking-[0.3em] text-primary">Most Loved</span>
              <h2 className="mt-2 md:mt-3 font-display text-3xl md:text-5xl">Featured pieces</h2>
            </div>
            <div className="hidden sm:flex flex-wrap gap-x-6 gap-y-2 text-base">
              <Link href="/shop" className="story-link">
                Shop all
              </Link>
              <Link href="/new-arrivals" className="story-link">
                New arrivals
              </Link>
              <Link href="/best-sellers" className="story-link">
                Best sellers
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
            {featuredProducts.map((p) => (
              <ProductCard key={p.slug} p={p} />
            ))}
          </div>
          {isMobile && (
            <Link href="/best-sellers" className="mt-6 inline-flex story-link text-sm">
              View all best sellers →
            </Link>
          )}
        </div>
      </section>

      {/* 5 — Brand story */}
      <section className="grid md:grid-cols-2 items-stretch">
        <div className="relative aspect-[16/10] md:aspect-auto min-h-[220px] md:min-h-[320px]">
          <OptimizedImage
            src={craft}
            alt="Master craftsman finishing solid walnut tabletop"
            layout="banner"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
        <div className="relative overflow-hidden text-background px-5 md:px-6 lg:px-16 py-10 md:py-20 flex flex-col justify-center">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${imgSrc(sectionBg)})` }}
            aria-hidden
          />
          <div className="absolute inset-0 bg-ink/65" aria-hidden />
          <div className="relative z-10">
          <span className="text-sm md:text-base uppercase tracking-[0.3em] text-secondary">Bespoke Atelier</span>
          <h2 className="mt-3 md:mt-4 font-display text-4xl md:text-[3.5rem] leading-tight text-balance">
            A piece made for the way you live.
          </h2>
          <p className="mt-4 md:mt-5 text-background/85 leading-relaxed max-w-md text-lg md:text-xl">
            From a single dimension change to a one-of-a-kind commission, our London atelier crafts
            furniture to your exact specification.
          </p>
          <div className="mt-6 md:mt-8 flex flex-col sm:flex-row flex-wrap gap-3 md:gap-4">
            <Link
              href="/services"
              className="btn-cta px-6 py-4 md:px-8 md:py-5 text-sm md:text-base uppercase tracking-[0.2em] inline-flex items-center justify-center gap-2 min-h-12"
            >
              Interior design <ArrowRight className="h-5 w-5" />
            </Link>
            <a
              href={whatsappLink("I'd like to discuss a bespoke commission with Astley.")}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-background/60 px-6 py-4 md:px-8 md:py-5 text-sm md:text-base uppercase tracking-[0.2em] rounded-full hover:bg-background hover:text-foreground transition-colors inline-flex items-center justify-center min-h-12"
            >
              WhatsApp
            </a>
            <a
              href="#request-quote"
              className="text-sm md:text-base uppercase tracking-[0.2em] text-secondary hover:text-background transition-colors self-center min-h-11 flex items-center"
            >
              Request a quote
            </a>
          </div>
          </div>
        </div>
      </section>

      {/* 6 — Why Astley (desktop only — reduces mobile scroll) */}
      <section className="hidden md:block px-6 lg:px-12 py-20 max-w-screen-2xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-sm uppercase tracking-[0.3em] text-primary">The Astley promise</span>
          <h2 className="mt-3 font-display text-4xl md:text-5xl">Built to outlast trends.</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: Hammer, title: "Hand-crafted", text: "Made in our London atelier by master makers." },
            { icon: Award, title: "10-year warranty", text: "Structural guarantee on every frame we build." },
            { icon: Compass, title: "Made to measure", text: "Dimensions, fabric and finish — yours to define." },
            { icon: Truck, title: "White-glove delivery", text: "Two-person install, worldwide shipping." },
          ].map((f) => (
            <div key={f.title} className="text-center">
              <div className="mx-auto w-12 h-12 rounded-full border border-primary/40 flex items-center justify-center text-primary">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-xl">{f.title}</h3>
              <p className="mt-2 text-base text-muted-foreground leading-relaxed">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7 — Gallery CTA (full gallery on /gallery) */}
      <section className="relative overflow-hidden min-h-[480px] md:min-h-[520px]">
        <OptimizedImage
          src={hero}
          alt="Astley interior design project"
          layout="banner"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-ink/60" />
        <div className="relative px-5 md:px-6 lg:px-12 py-12 md:py-20 max-w-screen-2xl mx-auto text-background grid lg:grid-cols-2 gap-10 lg:gap-16 items-center min-h-[inherit]">
          <div className="max-w-lg md:max-w-xl text-center md:text-left mx-auto md:mx-0">
            <span className="text-sm md:text-base uppercase tracking-[0.3em] text-secondary">Project gallery</span>
            <h2 className="mt-3 md:mt-4 font-display text-4xl md:text-[3.5rem] leading-tight text-balance">
              Interiors crafted for real homes.
            </h2>
            <p className="mt-3 md:mt-4 text-background/85 leading-relaxed text-lg md:text-xl hidden sm:block">
              Explore completed commissions across living, dining and bedroom suites.
            </p>
            <Link
              href="/gallery"
              className="mt-6 md:mt-8 btn-cta px-6 py-4 md:px-8 md:py-5 text-sm md:text-base uppercase tracking-[0.2em] inline-flex items-center gap-2 min-h-12"
            >
              View gallery <ArrowRight className="h-5 w-5" />
            </Link>
          </div>

          <SlideInFromRight
            className="relative z-10 flex items-center justify-center lg:justify-end pointer-events-none"
            floatClass="animate-float-straight"
          >
            <OptimizedImage
              src={tableSofas}
              alt="Astley sofa and coffee table"
              layout="banner"
              className="w-full max-w-[280px] sm:max-w-sm md:max-w-md lg:max-w-xl drop-shadow-[0_32px_48px_rgba(0,0,0,0.45)]"
            />
          </SlideInFromRight>
        </div>
      </section>

      {/* 8 — Social proof */}
      <section className="w-full bg-cream py-12 md:py-20">
        <div className="px-5 md:px-6 lg:px-12 max-w-screen-2xl mx-auto text-center mb-6 md:mb-10">
          <span className="text-xs md:text-sm uppercase tracking-[0.3em] text-primary">Clients</span>
          <h2 className="mt-2 md:mt-3 font-display text-3xl md:text-5xl">In their words</h2>
        </div>
        <div className="px-3 md:px-6 lg:px-12">
          <TestimonialSlider />
        </div>
      </section>

      {/* 9 — Request a quote */}
      <section id="request-quote" className="relative overflow-hidden text-background scroll-mt-20 md:scroll-mt-24">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${imgSrc(sectionBg)})` }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-ink/65" aria-hidden />
        <div className="relative z-10 px-5 md:px-6 lg:px-12 py-12 md:py-20 max-w-screen-2xl mx-auto grid lg:grid-cols-[1fr_1.1fr] gap-8 lg:gap-16 items-start">
          <div className="lg:sticky lg:top-28">
            <span className="text-sm md:text-base uppercase tracking-[0.3em] text-secondary">Start your project</span>
            <h2 className="mt-3 md:mt-4 font-display text-4xl md:text-[3.5rem] leading-tight text-balance">Request a quote</h2>
            <p className="mt-4 md:mt-5 text-background/85 leading-relaxed text-lg md:text-xl max-w-md">
              Share your brief and our atelier team will respond with tailored options and lead times.
            </p>
            <ul className="mt-6 md:mt-8 space-y-2 md:space-y-3 text-base md:text-lg text-background/80 hidden sm:block">
              <li>• Made-to-measure dimensions and finishes</li>
              <li>• Fabric swatches and timber samples on request</li>
              <li>• Typical response within one working day</li>
            </ul>
          </div>
          <div className="bg-background/5 backdrop-blur-sm border border-background/15 rounded-2xl md:rounded-3xl p-5 md:p-10">
            <p className="text-background/70 mb-6 text-base">Bespoke furniture, tailored to you.</p>
            <QuoteRequestForm variant="dark" />
          </div>
        </div>
      </section>

      {/* 10 — Press (desktop) */}
      <section className="hidden md:block border-y border-border">
        <div className="px-6 lg:px-12 py-10 max-w-screen-2xl mx-auto">
          <div className="text-center text-sm uppercase tracking-[0.3em] text-muted-foreground mb-6">
            As featured in
          </div>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-6 items-center justify-items-center opacity-70">
            {["Vogue Living", "Architectural Digest", "Elle Decor", "House & Garden", "Wallpaper*", "FT How To Spend It"].map(
              (n) => (
                <div key={n} className="font-display text-lg md:text-xl text-foreground/70 text-center">
                  {n}
                </div>
              ),
            )}
          </div>
          <p className="mt-6 text-center">
            <Link href="/press" className="story-link text-base">
              Press & media
            </Link>
          </p>
        </div>
      </section>

      {/* 11 — Showroom */}
      <section className="relative overflow-hidden min-h-[520px] md:min-h-[560px]">
        <OptimizedImage
          src={craft}
          alt="Astley London showroom"
          layout="banner"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-ink/70" />
        <div className="relative px-5 md:px-6 lg:px-12 py-12 md:py-20 max-w-screen-2xl mx-auto text-background grid lg:grid-cols-2 gap-10 lg:gap-16 items-center min-h-[inherit]">
          <div className="max-w-xl relative z-10">
            <span className="text-sm md:text-base uppercase tracking-[0.3em] text-secondary">Visit the atelier</span>
            <h2 className="mt-3 md:mt-4 font-display text-4xl md:text-[3.5rem] leading-tight text-balance">
              Experience the pieces in person.
            </h2>
            <p className="mt-4 md:mt-5 text-background/85 leading-relaxed text-lg md:text-xl">
              Sit, touch and feel each piece in our London showroom.
            </p>
            <div className="mt-5 md:mt-6 hidden sm:grid sm:grid-cols-2 gap-5 text-lg md:text-xl text-background/90">
              <div className="flex items-start gap-3">
                <MapPin className="h-6 w-6 text-secondary mt-0.5 shrink-0" />
                <span>
                  12 Pimlico Road
                  <br />
                  London SW1W 8NA
                </span>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-6 w-6 text-secondary mt-0.5 shrink-0" />
                <span>
                  Mon–Sat, 10–18
                  <br />
                  +44 (0)20 7000 0000
                </span>
              </div>
            </div>
            <div className="mt-6 md:mt-8 flex flex-col sm:flex-row flex-wrap gap-3 md:gap-4">
              <Link
                href="/showroom"
                className="btn-cta px-6 py-4 md:px-8 md:py-5 text-sm md:text-base uppercase tracking-[0.2em] inline-flex items-center justify-center gap-2 min-h-12"
              >
                Book a visit <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/contact"
                className="border border-background/60 px-6 py-4 md:px-8 md:py-5 text-sm md:text-base uppercase tracking-[0.2em] rounded-full hover:bg-background hover:text-foreground transition-colors inline-flex items-center justify-center min-h-12"
              >
                Contact us
              </Link>
            </div>
          </div>

          <SlideInFromRight
            className="relative z-10 flex items-center justify-center lg:justify-end pointer-events-none"
            floatClass="animate-float-sofa"
          >
            <OptimizedImage
              src={sofaShowcase}
              alt="Bespoke Astley sofa"
              layout="banner"
              className="w-full max-w-[280px] sm:max-w-sm md:max-w-md lg:max-w-lg drop-shadow-[0_32px_48px_rgba(0,0,0,0.45)]"
            />
          </SlideInFromRight>
        </div>
      </section>
    </>
  );
}
