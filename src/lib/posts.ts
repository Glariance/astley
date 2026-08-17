import type { StaticImageData } from "next/image";
import hero from "@/assets/hero-living.webp";
import craft from "@/assets/craftsmanship.webp";
import dining from "@/assets/cat-dining.webp";

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  image: string | StaticImageData;
  body: string;
};

export const POSTS: Post[] = [
  {
    slug: "anatomy-of-a-bespoke-sofa",
    title: "The anatomy of a bespoke sofa",
    excerpt: "Inside our atelier: from kiln-dried hardwood frames to hand-tied springs and feather-wrapped cushions.",
    date: "2026-04-12",
    author: "Imogen Astley",
    image: hero,
    body: "A sofa built to last is a sequence of quiet decisions. Beech for the frame, dowelled and corner-blocked. Eight-way hand-tied springs. Feather wraps over high-resilience foam. Every cover is pattern-matched before it's cut. The result is a seat that holds its shape for decades — and can be re-upholstered for the next.",
  },
  {
    slug: "choosing-the-right-walnut",
    title: "Choosing the right walnut",
    excerpt: "Black, claro, European — a maker's guide to walnut varieties and how to specify them.",
    date: "2026-03-02",
    author: "Edmund Astley",
    image: dining,
    body: "Walnut is a family, not a species. Black walnut for depth, European for its softer figure, claro when you want drama. We hand-select boards for grain and movement before any cut is made.",
  },
  {
    slug: "five-mistakes-to-avoid-when-designing-a-living-room",
    title: "Five mistakes to avoid when designing a living room",
    excerpt: "From rug-too-small to lighting-too-cold, the design pitfalls our team sees most often.",
    date: "2026-02-18",
    author: "Hannah Okafor",
    image: craft,
    body: "The most common mistake is the rug. It should sit under at least the front legs of every major seat. The second is overhead-only lighting. Layer it: floor, table, picture.",
  },
];

export const postBySlug = (slug: string) => POSTS.find(p => p.slug === slug);