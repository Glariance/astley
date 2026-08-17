import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import hero from "@/assets/hero-living.jpg";
import sofa from "@/assets/cat-sofa.jpg";
import bed from "@/assets/cat-bed.jpg";
import dining from "@/assets/cat-dining.jpg";
import chair from "@/assets/cat-chair.jpg";
import craft from "@/assets/craftsmanship.jpg";
import { useState } from "react";

const FILTERS = ["All", "Living Rooms", "Bedrooms", "Dining Rooms", "Custom Projects"] as const;
const ITEMS = [
  { src: hero, tag: "Living Rooms" }, { src: sofa, tag: "Custom Projects" },
  { src: bed, tag: "Bedrooms" }, { src: dining, tag: "Dining Rooms" },
  { src: chair, tag: "Living Rooms" }, { src: craft, tag: "Custom Projects" },
  { src: hero, tag: "Living Rooms" }, { src: bed, tag: "Bedrooms" },
  { src: dining, tag: "Dining Rooms" },
];

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Project Gallery — Astley Home Interiors" },
      { name: "description", content: "A selection of recent residential interiors and bespoke commissions by Astley." },
      { property: "og:title", content: "Project Gallery — Astley" },
      { property: "og:url", content: "/gallery" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  const [f, setF] = useState<(typeof FILTERS)[number]>("All");
  const list = f === "All" ? ITEMS : ITEMS.filter(i => i.tag === f);
  return (
    <>
      <PageHero eyebrow="Project gallery" title="Homes we've helped create." sub="A curated selection of recent residential and commercial commissions." />
      <div className="px-6 lg:px-12 py-12 max-w-screen-2xl mx-auto">
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {FILTERS.map(x => (
            <button key={x} onClick={() => setF(x)} className={`px-5 py-2 text-xs uppercase tracking-[0.2em] border transition-colors ${f === x ? "border-primary text-primary" : "border-border hover:border-primary"}`}>{x}</button>
          ))}
        </div>
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 [&>*]:mb-4">
          {list.map((it, i) => (
            <div key={i} className="break-inside-avoid overflow-hidden bg-cream group">
              <img src={it.src} alt={it.tag} loading="lazy" className="w-full transition-transform duration-700 group-hover:scale-105" />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}