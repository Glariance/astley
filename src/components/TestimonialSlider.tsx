"use client";

import { useEffect, useState } from "react";
import { Star } from "lucide-react";

type T = { name: string; role: string; quote: string };

const TESTIMONIALS: T[] = [
  { name: "Helena W.", role: "Private residence, Kensington", quote: "The bespoke Halcyon transformed our drawing room. The craftsmanship is genuinely extraordinary." },
  { name: "Marcus R.", role: "Architect, Notting Hill", quote: "Astley is my first call for clients who demand pieces that will still feel relevant in twenty years." },
  { name: "Sofia P.", role: "Hotel group, Mayfair", quote: "From specification to install, faultless. They feel like an extension of our design team." },
  { name: "James A.", role: "Interior designer, Chelsea", quote: "The attention to detail and material quality is unmatched. Every piece tells a story of true craft." },
  { name: "Olivia M.", role: "Private client, Holland Park", quote: "An absolute joy from start to finish. The team's eye for proportion and finish is exceptional." },
  { name: "Daniel K.", role: "Developer, Marylebone", quote: "Astley's pieces elevate every project. Timeless designs that our clients fall in love with instantly." },
];

const DELAY = 5000;

export function TestimonialSlider() {
  const [perView, setPerView] = useState(1);
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setPerView(w >= 1024 ? 3 : w >= 640 ? 2 : 1);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const extended = [...TESTIMONIALS, ...TESTIMONIALS.slice(0, perView)];

  useEffect(() => {
    setIndex(0);
  }, [perView]);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => i + 1), DELAY);
    return () => clearInterval(id);
  }, [perView]);

  useEffect(() => {
    if (index === TESTIMONIALS.length) {
      const t = setTimeout(() => {
        setAnimate(false);
        setIndex(0);
      }, 900);
      return () => clearTimeout(t);
    }
  }, [index]);

  useEffect(() => {
    if (!animate) {
      const r = requestAnimationFrame(() => setAnimate(true));
      return () => cancelAnimationFrame(r);
    }
  }, [animate]);

  const slideBasis = 100 / perView;

  return (
    <div className="w-full overflow-hidden">
      <div
        className="flex w-full"
        style={{
          transform: `translateX(-${index * slideBasis}%)`,
          transition: animate ? "transform 900ms cubic-bezier(0.65, 0, 0.35, 1)" : "none",
        }}
      >
        {extended.map((t, i) => (
          <div
            key={`${t.name}-${i}`}
            className="shrink-0 px-3 md:px-4 box-border"
            style={{ flex: `0 0 ${slideBasis}%` }}
          >
            <figure className="bg-background border border-border p-6 md:p-8 h-full min-h-[220px]">
              <div className="flex gap-0.5 text-primary">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-4 md:mt-5 font-display text-lg md:text-xl leading-snug text-balance">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 md:mt-6 text-sm">
                <div className="font-medium">{t.name}</div>
                <div className="text-muted-foreground">{t.role}</div>
              </figcaption>
            </figure>
          </div>
        ))}
      </div>
    </div>
  );
}
