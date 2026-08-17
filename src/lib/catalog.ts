import type { StaticImageData } from "next/image";
import singleSofa from "@/assets/single-sofa.webp";
import bed from "@/assets/cat-bed.webp";
import dining from "@/assets/cat-dining.webp";
import chair from "@/assets/cat-chair.webp";
import livingRoom from "@/assets/hero-living.webp";
import diningRoom from "@/assets/hero-dining.webp";
import bedroom from "@/assets/hero-bedroom.webp";
import craftsmanship from "@/assets/craftsmanship.webp";

export type ImgSrc = string | StaticImageData;

export type Category = {
  slug: string;
  name: string;
  blurb: string;
  image: ImgSrc;
};

export const CATEGORIES: Category[] = [
  { slug: "bespoke-sofa", name: "Bespoke Sofa", blurb: "Made to your exact dimensions, fabric and form.", image: livingRoom },
  { slug: "sofa", name: "Sofa", blurb: "Signature silhouettes upholstered by hand.", image: livingRoom },
  { slug: "beds", name: "Beds", blurb: "Upholstered headboards & solid-wood frames.", image: bed },
  { slug: "arm-chairs", name: "Arm Chairs", blurb: "Sculptural seating for quiet corners.", image: chair },
  { slug: "recliners", name: "Recliners", blurb: "Engineered comfort, tailored finishes.", image: chair },
  { slug: "dining-tables", name: "Dining Tables", blurb: "Solid walnut, oak and ash, finished by hand.", image: dining },
  { slug: "dining-sets", name: "Dining Sets", blurb: "Curated table + chair compositions.", image: dining },
  { slug: "dining-chairs", name: "Dining Chairs", blurb: "Refined silhouettes, lasting comfort.", image: dining },
  { slug: "mattress", name: "Mattress", blurb: "Memory foam, orthopaedic, spring & hybrid.", image: bed },
  { slug: "coffee-tables", name: "Coffee Tables", blurb: "Quiet centrepieces in stone & timber.", image: dining },
  { slug: "chest-of-drawers", name: "Chest of Drawers", blurb: "Storage with architectural presence.", image: bed },
  { slug: "dressing-tables", name: "Dressing Tables", blurb: "Intimate luxury for the bedroom suite.", image: bed },
];

export type ProductDimensions = {
  widthCm: number;
  depthCm: number;
  heightCm: number;
  seatHeightCm?: number;
  weightKg?: number;
};

export type Product = {
  slug: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  salePrice?: number;
  currency: string;
  image: ImgSrc;
  hoverImage?: ImgSrc;
  gallery?: ImgSrc[];
  badge?: string;
  description: string;
  material: string;
  fabric?: string;
  colors: string[];
  sizes?: string[];
  dimensions: ProductDimensions;
  careInstructions: string;
  delivery: string;
  warranty: string;
  bestSeller?: boolean;
  newArrival?: boolean;
};

export const formatDimensions = (d: ProductDimensions) =>
  `W ${d.widthCm} × D ${d.depthCm} × H ${d.heightCm} cm`;

export const formatDimensionsShort = (d: ProductDimensions) =>
  `${d.widthCm} × ${d.depthCm} × ${d.heightCm} cm`;

export const PRODUCTS: Product[] = [
  {
    slug: "halcyon-curved-sofa", name: "Halcyon Curved Sofa", sku: "AST-SF-001",
    category: "bespoke-sofa", price: 6450, currency: "£", image: singleSofa, hoverImage: livingRoom, badge: "Bespoke",
    description: "A sweeping curved silhouette upholstered in ivory bouclé over a solid hardwood frame. Hand-finished, made to order in our London workshop.",
    material: "Solid Hardwood", fabric: "Bouclé",
    colors: ["Cream", "Beige", "Grey", "Custom"], sizes: ["2 Seater", "3 Seater", "L Shape", "Custom"],
    dimensions: { widthCm: 220, depthCm: 95, heightCm: 82, seatHeightCm: 45, weightKg: 78 },
    careInstructions: "Vacuum upholstery weekly with a soft brush. Rotate cushions monthly. Professional clean every 12–18 months. Avoid direct sunlight to preserve bouclé texture.",
    delivery: "8–10 weeks", warranty: "10-year frame warranty", bestSeller: true,
  },
  {
    slug: "ellingham-3-seater", name: "Ellingham 3-Seater Sofa", sku: "AST-SF-002",
    category: "sofa", price: 3980, salePrice: 3490, currency: "£", image: livingRoom, hoverImage: dining, badge: "Best Seller",
    description: "Tailored English roll-arm sofa with feather-wrapped cushions and turned beech legs.",
    material: "Beech Wood", fabric: "Linen",
    colors: ["Cream", "Beige", "Brown"], sizes: ["2 Seater", "3 Seater"],
    dimensions: { widthCm: 210, depthCm: 92, heightCm: 85, seatHeightCm: 44, weightKg: 65 },
    careInstructions: "Plump feather cushions daily. Spot-clean linen with a damp cloth. Frame: dust with a dry microfibre cloth. Annual professional upholstery clean recommended.",
    delivery: "6–8 weeks", warranty: "10-year frame warranty", bestSeller: true,
  },
  {
    slug: "marlow-upholstered-bed", name: "Marlow Upholstered Bed", sku: "AST-BD-001",
    category: "beds", price: 2890, currency: "£", image: bed, hoverImage: chair,
    description: "A wingback silhouette upholstered in warm taupe linen, on a solid ash frame.",
    material: "Ash Wood", fabric: "Linen",
    colors: ["Beige", "Grey", "Brown"], sizes: ["Queen", "King", "Super King"],
    dimensions: { widthCm: 193, depthCm: 215, heightCm: 128, weightKg: 85 },
    careInstructions: "Dust headboard weekly. Wipe ash frame with a barely damp cloth. Use a mattress protector. Avoid harsh chemicals on linen upholstery.",
    delivery: "5–7 weeks", warranty: "10-year frame warranty", newArrival: true,
  },
  {
    slug: "ashbury-walnut-dining-table", name: "Ashbury Walnut Dining Table", sku: "AST-DT-001",
    category: "dining-tables", price: 4250, currency: "£", image: dining, hoverImage: chair, badge: "New",
    description: "Solid American walnut top on a tapered pedestal base, finished with a natural oil.",
    material: "Solid Walnut",
    colors: ["Walnut", "Oak"], sizes: ["6 Seater", "8 Seater", "10 Seater", "Custom"],
    dimensions: { widthCm: 200, depthCm: 100, heightCm: 76, weightKg: 62 },
    careInstructions: "Wipe spills immediately. Use coasters and placemats. Re-oil walnut annually with our care kit. Avoid heat above 40°C and direct sunlight.",
    delivery: "7–9 weeks", warranty: "10-year structural warranty", newArrival: true, bestSeller: true,
  },
  {
    slug: "rivoli-leather-armchair", name: "Rivoli Leather Armchair", sku: "AST-AC-001",
    category: "arm-chairs", price: 1980, currency: "£", image: chair, hoverImage: bed,
    description: "A curved tub chair in full-grain caramel leather, hand-stitched and aged to a soft patina.",
    material: "Solid Hardwood", fabric: "Leather",
    colors: ["Brown", "Black", "Cream"], sizes: ["1 Seater"],
    dimensions: { widthCm: 78, depthCm: 82, heightCm: 76, seatHeightCm: 42, weightKg: 18 },
    careInstructions: "Condition leather every 6 months with a pH-neutral balm. Blot spills immediately. Keep away from radiators; leather will develop a natural patina over time.",
    delivery: "4–6 weeks", warranty: "5-year warranty", bestSeller: true,
  },
  {
    slug: "halcyon-coffee-table", name: "Halcyon Walnut Coffee Table", sku: "AST-CT-001",
    category: "coffee-tables", price: 1490, currency: "£", image: dining, hoverImage: chair,
    description: "Sculptural walnut block with a hand-rubbed oil finish.",
    material: "Solid Walnut",
    colors: ["Walnut"], sizes: ["Standard", "Large"],
    dimensions: { widthCm: 120, depthCm: 60, heightCm: 40, weightKg: 28 },
    careInstructions: "Dust with a soft dry cloth. Use felt pads under decorative objects. Re-apply natural oil finish once a year to maintain the walnut grain.",
    delivery: "5–7 weeks", warranty: "10-year warranty",
  },
  {
    slug: "savile-dining-chair", name: "Savile Dining Chair", sku: "AST-DC-001",
    category: "dining-chairs", price: 590, currency: "£", image: dining, hoverImage: bed,
    description: "Sculpted oak frame with linen upholstered seat. Sold in pairs.",
    material: "Oak", fabric: "Linen",
    colors: ["Cream", "Beige", "Grey"],
    dimensions: { widthCm: 48, depthCm: 54, heightCm: 88, seatHeightCm: 48, weightKg: 6 },
    careInstructions: "Vacuum seat upholstery monthly. Wipe oak frame with a damp cloth and dry immediately. Sold in pairs — order two for dining sets.",
    delivery: "4–6 weeks", warranty: "5-year warranty", newArrival: true,
  },
  {
    slug: "serenity-memory-mattress", name: "Serenity Memory Foam Mattress", sku: "AST-MT-001",
    category: "mattress", price: 1290, currency: "£", image: bed, hoverImage: bedroom,
    description: "Pressure-relieving memory foam with a cool-touch knit cover.",
    material: "Memory Foam",
    colors: ["White"], sizes: ["Single", "Queen", "King", "Super King"],
    dimensions: { widthCm: 150, depthCm: 200, heightCm: 28, weightKg: 32 },
    careInstructions: "Rotate mattress head-to-foot every 3 months. Use a breathable mattress protector. Spot-clean cover only — do not remove or machine wash.",
    delivery: "1–2 weeks", warranty: "10-year warranty",
  },
];

export const productBySlug = (slug: string) => PRODUCTS.find(p => p.slug === slug);
export const productsByCategory = (slug: string) => PRODUCTS.filter(p => p.category === slug);
export const categoryBySlug = (slug: string) => CATEGORIES.find(c => c.slug === slug);
export const formatPrice = (p: Product) =>
  `${p.currency}${(p.salePrice ?? p.price).toLocaleString()}`;

const CATEGORY_GALLERY_EXTRAS: Record<string, ImgSrc[]> = {
  "bespoke-sofa": [livingRoom, craftsmanship, bedroom],
  "sofa": [livingRoom, craftsmanship, diningRoom],
  "beds": [bedroom, craftsmanship, livingRoom],
  "arm-chairs": [livingRoom, craftsmanship, bedroom],
  "recliners": [livingRoom, craftsmanship, bedroom],
  "dining-tables": [diningRoom, craftsmanship, livingRoom],
  "dining-sets": [diningRoom, craftsmanship, livingRoom],
  "dining-chairs": [diningRoom, craftsmanship, livingRoom],
  "mattress": [bedroom, craftsmanship, livingRoom],
  "coffee-tables": [livingRoom, craftsmanship, diningRoom],
  "chest-of-drawers": [bedroom, craftsmanship, livingRoom],
  "dressing-tables": [bedroom, craftsmanship, livingRoom],
};

import { imgSrc } from "@/lib/img";

export const productGallery = (p: Product): string[] => {
  if (p.gallery && p.gallery.length > 0) return p.gallery.map(imgSrc);
  const extras = CATEGORY_GALLERY_EXTRAS[p.category] ?? [livingRoom, craftsmanship, bedroom];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const src of [p.image, ...(p.hoverImage ? [p.hoverImage] : []), ...extras]) {
    const url = imgSrc(src);
    if (!seen.has(url)) { seen.add(url); out.push(url); }
    if (out.length >= 4) break;
  }
  return out;
};

export const COLOR_SWATCHES: Record<string, string> = {
  Cream: "#efe7d8",
  Beige: "#d8c4a4",
  Grey: "#8c8c8c",
  Brown: "#6b4a2b",
  Black: "#1a1a1a",
  White: "#f6f3ec",
  Walnut: "#5a3a23",
  Oak: "#b58c5a",
  Custom: "linear-gradient(135deg,#c9a36a,#8c8c8c)",
};
export const colorSwatch = (name: string) => COLOR_SWATCHES[name] ?? "#c9a36a";