"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { StaticImageData } from "next/image";
import { imgSrc } from "@/lib/img";
import hero from "@/assets/hero-living.webp";
import bedroom from "@/assets/hero-bedroom.webp";
import dining from "@/assets/hero-dining.webp";
import singleSofa from "@/assets/single-sofa.webp";
import guildfordRecliner from "@/assets/guildford-recliner-chair.webp";
import goldBed from "@/assets/gold-bed.webp";

type Slide = {
  image: string | StaticImageData;
  featureImage?: string | StaticImageData;
  eyebrow: string;
  title: string;
  copy: string;
  ctaLabel: string;
  ctaTo: string;
  altLabel: string;
  altTo: string;
};

const SLIDES: Slide[] = [
  {
    image: hero,
    featureImage: singleSofa,
    eyebrow: "Atelier No. 12 — London",
    title: "Furniture crafted to live with, for generations.",
    copy: "Bespoke sofas, beds and dining made to measure in our London workshop — finished by hand in heritage timbers and natural fabrics.",
    ctaLabel: "Explore the Collection",
    ctaTo: "/shop",
    altLabel: "Interior Design",
    altTo: "/services",
  },
  {
    image: bedroom,
    featureImage: guildfordRecliner,
    eyebrow: "Bedroom Collection",
    title: "Restful sanctuaries, dressed in linen and walnut.",
    copy: "Upholstered headboards, solid-wood frames and orthopaedic mattresses — engineered for a quieter night, a softer morning.",
    ctaLabel: "Shop Bedroom",
    ctaTo: "/category/beds",
    altLabel: "View Mattresses",
    altTo: "/category/mattress",
  },
  {
    image: dining,
    featureImage: goldBed,
    eyebrow: "Dining Collection",
    title: "A table to gather around, for years to come.",
    copy: "Solid walnut, oak and ash — hand-finished pedestal tables paired with sculpted chairs from our atelier.",
    ctaLabel: "Shop Dining",
    ctaTo: "/category/dining-tables",
    altLabel: "View Dining Sets",
    altTo: "/category/dining-sets",
  },
];

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [kenBurns, setKenBurns] = useState(false);
  const featureRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const touchStartX = useRef<number | null>(null);
  const [loadedSlides, setLoadedSlides] = useState<Set<number>>(() => new Set([0]));

  const go = (next: number) => {
    const n = ((next % SLIDES.length) + SLIDES.length) % SLIDES.length;
    setIndex(n);
    setLoadedSlides((prev) => new Set(prev).add(n).add((n + 1) % SLIDES.length));
  };

  useEffect(() => {
    const t = window.setTimeout(() => setKenBurns(true), 800);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setIndex((i) => {
        const n = (i + 1) % SLIDES.length;
        setLoadedSlides((prev) => new Set(prev).add(n).add((n + 1) % SLIDES.length));
        return n;
      });
    }, 6500);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  useEffect(() => {
    const el = slideRefs.current[index];
    if (!el) return;
    const content = el.querySelector<HTMLElement>("[data-slide-content]");
    if (!content) return;
    const targets = content.querySelectorAll<HTMLElement>("[data-slide-item]");

    let cancelled = false;
    import("gsap").then(({ default: gsap }) => {
      if (cancelled) return;
      gsap.fromTo(
        targets,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out", stagger: 0.12 },
      );
    });

    return () => {
      cancelled = true;
    };
  }, [index]);

  useEffect(() => {
    const el = featureRef.current;
    if (!el || !SLIDES[index].featureImage) return;

    let cancelled = false;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    import("gsap").then(({ default: gsap }) => {
      if (cancelled) return;
      gsap.killTweensOf(el);
      if (prefersReduced) {
        gsap.set(el, { x: 0, opacity: 1 });
        return;
      }
      gsap.fromTo(
        el,
        { x: 72, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.85, ease: "power2.out", delay: 0.35 },
      );
    });

    return () => {
      cancelled = true;
    };
  }, [index]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    if (Math.abs(delta) > 48) go(delta > 0 ? index + 1 : index - 1);
    touchStartX.current = null;
  };

  return (
    <section
      className="relative h-[70vh] min-h-[420px] md:h-[88vh] md:min-h-[600px] w-full overflow-hidden bg-ink touch-pan-y"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {SLIDES.map((s, i) => (
        <div
          key={i}
          ref={(el) => {
            slideRefs.current[i] = el;
          }}
          className={`absolute inset-0 transition-opacity duration-[1200ms] ease-out ${
            i === index ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
          }`}
          aria-hidden={i !== index}
        >
          {loadedSlides.has(i) && (
            <img
              src={imgSrc(s.image)}
              alt={s.title}
              width={1920}
              height={1280}
              sizes="100vw"
              decoding={i === 0 ? "sync" : "async"}
              className={`absolute inset-0 h-full w-full object-cover ${
                i === index && kenBurns ? "animate-ken-burns" : ""
              }`}
              fetchPriority={i === 0 ? "high" : "low"}
              loading={i === 0 ? "eager" : "lazy"}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-ink/75 via-ink/40 to-ink/30" />
          <div className="relative h-full max-w-screen-2xl mx-auto px-5 md:px-6 lg:px-12 grid lg:grid-cols-[1fr_1fr] gap-8 items-end pb-16 md:pb-28">
            <div data-slide-content className="max-w-2xl text-background md:ml-8 lg:ml-16">
              <span data-slide-item className="text-xs md:text-sm uppercase tracking-[0.3em] text-secondary">
                {s.eyebrow}
              </span>
              <h1
                data-slide-item
                className="mt-3 md:mt-5 font-display text-[2rem] leading-tight sm:text-4xl md:text-6xl lg:text-7xl md:leading-[1.05] text-balance"
              >
                {s.title}
              </h1>
              <p
                data-slide-item
                className="mt-4 md:mt-6 text-base md:text-xl text-background/80 max-w-lg leading-relaxed hidden sm:block"
              >
                {s.copy}
              </p>
              <div data-slide-item className="mt-6 md:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Link
                  href={s.ctaTo}
                  className="btn-cta px-6 py-4 md:px-8 md:py-5 text-sm md:text-base uppercase tracking-[0.2em] inline-flex items-center justify-center gap-2 min-h-12"
                >
                  {s.ctaLabel} <ArrowRight className="h-5 w-5" />
                </Link>
                <Link
                  href={s.altTo}
                  className="border border-background/60 text-background px-6 py-4 md:px-8 md:py-5 text-sm md:text-base uppercase tracking-[0.2em] rounded-full hover:bg-background hover:text-foreground transition-colors inline-flex items-center justify-center min-h-12"
                >
                  {s.altLabel}
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}

      {SLIDES[index].featureImage && (
        <div className="absolute inset-y-0 right-0 z-[15] hidden md:flex w-[46%] lg:w-[50%] items-end justify-center pointer-events-none px-8 lg:px-16 pb-16 md:pb-24 -translate-x-8 lg:-translate-x-14 xl:-translate-x-20">
          <div ref={featureRef} className="w-full max-w-sm lg:max-w-md xl:max-w-lg opacity-0">
            <img
              key={index}
              src={imgSrc(SLIDES[index].featureImage!)}
              alt=""
              className="w-full object-contain drop-shadow-[0_32px_48px_rgba(0,0,0,0.5)] animate-float-straight"
            />
          </div>
        </div>
      )}

      <button
        type="button"
        aria-label="Previous slide"
        onClick={() => go(index - 1)}
        className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 md:h-12 md:w-12 items-center justify-center rounded-full border border-primary text-background/90 backdrop-blur-sm hover:bg-background hover:text-foreground transition-all duration-500"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={() => go(index + 1)}
        className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 md:h-12 md:w-12 items-center justify-center rounded-full border border-primary text-background/90 backdrop-blur-sm hover:bg-background hover:text-foreground transition-all duration-500"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      <div className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 md:gap-3">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => go(i)}
            className="flex h-11 w-11 items-center justify-center"
          >
            <span
              className={`block h-1.5 rounded-full transition-all duration-500 ${
                i === index ? "w-8 md:w-10 bg-secondary" : "w-4 md:w-5 bg-background/40"
              }`}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
