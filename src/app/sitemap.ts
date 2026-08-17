import type { MetadataRoute } from "next";
import { CATEGORIES, PRODUCTS } from "@/lib/catalog";
import { POSTS } from "@/lib/posts";

export const dynamic = "force-static";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { url: "/", changeFrequency: "weekly" as const, priority: 1 },
    { url: "/shop", changeFrequency: "weekly" as const, priority: 0.9 },
    { url: "/best-sellers", changeFrequency: "weekly" as const, priority: 0.85 },
    { url: "/new-arrivals", changeFrequency: "weekly" as const, priority: 0.85 },
    { url: "/about", changeFrequency: "monthly" as const, priority: 0.7 },
    { url: "/services", changeFrequency: "monthly" as const, priority: 0.8 },
    { url: "/gallery", changeFrequency: "monthly" as const, priority: 0.7 },
    { url: "/showroom", changeFrequency: "monthly" as const, priority: 0.7 },
    { url: "/custom-orders", changeFrequency: "monthly" as const, priority: 0.75 },
    { url: "/trade-program", changeFrequency: "monthly" as const, priority: 0.65 },
    { url: "/care-guide", changeFrequency: "monthly" as const, priority: 0.5 },
    { url: "/contact", changeFrequency: "yearly" as const, priority: 0.6 },
    { url: "/faq", changeFrequency: "monthly" as const, priority: 0.6 },
    { url: "/blog", changeFrequency: "weekly" as const, priority: 0.7 },
    { url: "/privacy", priority: 0.3 },
    { url: "/terms", priority: 0.3 },
    { url: "/shipping", priority: 0.4 },
    { url: "/returns", priority: 0.4 },
    { url: "/refund", priority: 0.3 },
    { url: "/cookies", priority: 0.3 },
    { url: "/warranty", priority: 0.4 },
    { url: "/sitemap", priority: 0.3 },
  ];

  return [
    ...staticPages.map((p) => ({ ...p, url: `${BASE_URL}${p.url}` })),
    ...CATEGORIES.map((c) => ({
      url: `${BASE_URL}/category/${c.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...PRODUCTS.map((p) => ({
      url: `${BASE_URL}/product/${p.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...POSTS.map((p) => ({
      url: `${BASE_URL}/blog/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
