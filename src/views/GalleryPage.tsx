"use client";
import { imgSrc } from "@/lib/img";
import { PageHero } from "@/components/PageHero";
import hero from "@/assets/hero-living.webp";
import sofa from "@/assets/cat-sofa.webp";
import bed from "@/assets/cat-bed.webp";
import dining from "@/assets/cat-dining.webp";
import chair from "@/assets/cat-chair.webp";
import craft from "@/assets/craftsmanship.webp";
import { useState } from "react";

const FILTERS = ["All", "Living Rooms", "Bedrooms", "Dining Rooms", "Custom Projects"] as const;
const ITEMS = [
  { src: hero, tag: "Living Rooms" }, { src: sofa, tag: "Custom Projects" },
  { src: bed, tag: "Bedrooms" }, { src: dining, tag: "Dining Rooms" },
  { src: chair, tag: "Living Rooms" }, { src: craft, tag: "Custom Projects" },
  { src: hero, tag: "Living Rooms" }, { src: bed, tag: "Bedrooms" },
  { src: dining, tag: "Dining Rooms" },
];


export default function GalleryPage() {
  const [f, setF] = useState<(typeof FILTERS)[number]>("All");
  const list = f === "All" ? ITEMS : ITEMS.filter(i => i.tag === f);
  return (
    <>
      <PageHero eyebrow="Project gallery" title="Homes we've helped create." sub="A curated selection of recent residential and commercial commissions." />
      <div className="px-6 lg:px-12 py-12 max-w-screen-2xl mx-auto">
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {FILTERS.map(x => (
            <button
              key={x}
              type="button"
              onClick={() => setF(x)}
              className={`px-5 py-2.5 text-xs uppercase tracking-[0.2em] btn-cta min-h-11 ${
                f === x ? "ring-2 ring-background/35 ring-offset-2 ring-offset-primary" : "opacity-90 hover:opacity-100"
              }`}
            >
              {x}
            </button>
          ))}
        </div>
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 [&>*]:mb-4">
          {list.map((it, i) => (
            <div key={i} className="break-inside-avoid overflow-hidden bg-cream group">
              <img src={imgSrc(it.src)} alt={it.tag} loading="lazy" className="w-full transition-transform duration-700 group-hover:scale-105" />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}