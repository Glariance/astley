import type { Metadata } from "next";
import { SITE } from "@/lib/site";

const DEFAULT_SITE_URL = "https://www.astleyhome.com";

export function getSiteUrl() {
  const url = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  return url || DEFAULT_SITE_URL;
}

export function absoluteUrl(path: string) {
  const base = getSiteUrl();
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalized}`;
}

type PageMetaInput = {
  title: string;
  description: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
};

export function buildPageMetadata({
  title,
  description,
  path = "/",
  image,
  noIndex = false,
}: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  const ogImage = image ? absoluteUrl(image) : absoluteUrl("/opengraph-image.jpg");

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE.name,
      type: "website",
      locale: "en_GB",
      images: [{ url: ogImage, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export type FaqItem = { question: string; answer: string };

export function faqJsonLd(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function productJsonLd(product: {
  name: string;
  slug: string;
  description: string;
  sku: string;
  price: number;
  salePrice?: number;
  currency: string;
  image: string;
  categoryName?: string;
}) {
  const price = product.salePrice ?? product.price;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    sku: product.sku,
    image: absoluteUrl(product.image),
    brand: { "@type": "Brand", name: SITE.name },
    category: product.categoryName,
    offers: {
      "@type": "Offer",
      url: absoluteUrl(`/product/${product.slug}`),
      priceCurrency: "GBP",
      price: price.toFixed(2),
      availability: "https://schema.org/InStock",
      seller: { "@type": "Organization", name: SITE.name },
    },
  };
}

export function collectionJsonLd(category: {
  name: string;
  slug: string;
  description: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: category.name,
    description: category.description,
    url: absoluteUrl(`/category/${category.slug}`),
    ...(category.image ? { image: absoluteUrl(category.image) } : {}),
    isPartOf: { "@type": "WebSite", name: SITE.name, url: getSiteUrl() },
  };
}

/** Static page titles & descriptions */
export const STATIC_PAGE_SEO: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Astley Home Interiors — Bespoke Luxury Furniture London",
    description:
      "Hand-crafted bespoke sofas, beds and dining furniture from our London atelier. Made to measure in walnut, oak and linen. White-glove delivery worldwide.",
  },
  "/shop": {
    title: "Shop Luxury Furniture Collections — Astley Home Interiors",
    description:
      "Browse bespoke sofas, beds, dining tables and armchairs crafted in our London workshop. Premium materials, made to measure, delivered with care.",
  },
  "/about": {
    title: "About Astley — London Furniture Atelier & Interior Design",
    description:
      "Discover the story behind Astley Home Interiors — master makers, heritage timbers and a London atelier crafting furniture built to last generations.",
  },
  "/services": {
    title: "Interior Design Services London — Astley Home Interiors",
    description:
      "Full-service residential and commercial interior design — concept, space planning, bespoke joinery and white-glove installation from our London studio.",
  },
  "/gallery": {
    title: "Interior Design Gallery — Astley Home Projects",
    description:
      "Explore completed Astley commissions across living rooms, bedrooms and dining suites — bespoke furniture styled in real homes.",
  },
  "/contact": {
    title: "Contact Astley Home Interiors — London Showroom",
    description:
      "Get in touch with our London atelier for bespoke furniture quotes, interior design consultations and showroom appointments.",
  },
  "/faq": {
    title: "Furniture FAQ — Bespoke Orders, Delivery & Warranty",
    description:
      "Answers about bespoke lead times, fabric options, international delivery, warranties and visiting our London showroom.",
  },
  "/blog": {
    title: "Journal — Furniture & Interior Design Insights",
    description:
      "Stories from the Astley atelier — material guides, design advice and behind-the-scenes craftsmanship.",
  },
  "/showroom": {
    title: "London Showroom — Visit Astley Home Interiors",
    description:
      "Book a private appointment at our London showroom. Sit, touch and commission bespoke furniture with our design team.",
  },
  "/best-sellers": {
    title: "Best Selling Furniture — Astley Home Interiors",
    description:
      "Our most-loved bespoke sofas, beds and dining pieces — hand-crafted in London and chosen by interior designers worldwide.",
  },
  "/new-arrivals": {
    title: "New Arrivals — Latest Furniture Collections",
    description:
      "Discover the newest pieces from our London atelier — fresh silhouettes in walnut, linen and full-grain leather.",
  },
  "/custom-orders": {
    title: "Custom Bespoke Furniture Orders — Made to Measure",
    description:
      "Commission one-of-a-kind furniture tailored to your space — dimensions, fabric and finish specified with our atelier team.",
  },
  "/trade-program": {
    title: "Trade Program for Designers — Astley Home Interiors",
    description:
      "Preferential pricing, CAD libraries and dedicated account management for interior designers, architects and developers.",
  },
  "/care-guide": {
    title: "Furniture Care Guide — Walnut, Linen & Leather",
    description:
      "How to care for solid hardwood, natural fabrics and leather upholstery so your Astley pieces age beautifully.",
  },
  "/sale": {
    title: "Furniture Sale — Selected Pieces | Astley Home Interiors",
    description:
      "Shop selected Astley sofas, beds and dining pieces at reduced prices. Hand-crafted in London — limited availability.",
  },
  "/shipping": {
    title: "Furniture Delivery & Shipping — White-Glove UK & International",
    description:
      "White-glove two-person delivery across the UK. International crating and freight arranged on request. Lead times confirmed at order.",
  },
  "/returns": {
    title: "Returns Policy — Astley Home Interiors",
    description:
      "Returns and exchanges for Astley furniture orders. Bespoke made-to-measure pieces are subject to separate terms.",
  },
  "/press": {
    title: "Press & Media — Astley Home Interiors",
    description:
      "Astley Home Interiors in the press — features in Vogue Living, Architectural Digest, Elle Decor and more.",
  },
  "/reviews": {
    title: "Customer Reviews — Astley Home Interiors",
    description:
      "Read what clients say about Astley bespoke furniture, interior design and white-glove delivery.",
  },
  "/sustainability": {
    title: "Sustainability — FSC Timber & Responsible Craft",
    description:
      "How Astley sources FSC-certified hardwoods, reduces waste in our London workshop and builds furniture to last generations.",
  },
  "/privacy": {
    title: "Privacy Policy — Astley Home Interiors",
    description: "How Astley Home Interiors collects, uses and protects your personal data.",
  },
  "/terms": {
    title: "Terms & Conditions — Astley Home Interiors",
    description: "Terms of sale for Astley Home Interiors bespoke furniture and interior design services.",
  },
  "/warranty": {
    title: "Furniture Warranty — 10-Year Frame Guarantee",
    description:
      "Astley structural warranty on hardwood frames and upholstery guarantees. Full terms for bespoke furniture orders.",
  },
  "/cookies": {
    title: "Cookie Policy — Astley Home Interiors",
    description: "How Astley Home Interiors uses cookies and similar technologies on this website.",
  },
  "/refund": {
    title: "Refund Policy — Astley Home Interiors",
    description:
      "When refunds apply to Astley furniture orders, how they are processed and deposit terms for bespoke commissions.",
  },
  "/sitemap": {
    title: "Sitemap — Astley Home Interiors",
    description: "Browse all pages, collections and policies on the Astley Home Interiors website.",
  },
};

export function staticPageMetadata(path: string, options?: { noIndex?: boolean }): Metadata {
  const seo = STATIC_PAGE_SEO[path];
  if (!seo) {
    return buildPageMetadata({
      title: SITE.name,
      description: SITE.description,
      path,
      noIndex: options?.noIndex,
    });
  }
  return buildPageMetadata({ ...seo, path, noIndex: options?.noIndex });
}
