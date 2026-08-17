import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { CATEGORIES } from "@/lib/catalog";

export const Route = createFileRoute("/sitemap")({
  head: () => ({ meta: [{ title: "Sitemap — Astley Home Interiors" }], links: [{ rel: "canonical", href: "/sitemap" }] }),
  component: SitemapPage,
});

const GROUPS = [
  { title: "Shop", links: [
    { to: "/shop", label: "All Collections" },
    { to: "/new-arrivals", label: "New Arrivals" },
    { to: "/best-sellers", label: "Best Sellers" },
    { to: "/sale", label: "Sale" },
    { to: "/custom-orders", label: "Custom Orders" },
  ]},
  { title: "Studio", links: [
    { to: "/about", label: "About" },
    { to: "/services", label: "Interior Design" },
    { to: "/gallery", label: "Gallery" },
    { to: "/blog", label: "Journal" },
    { to: "/showroom", label: "Showroom" },
    { to: "/press", label: "Press" },
    { to: "/careers", label: "Careers" },
    { to: "/sustainability", label: "Sustainability" },
    { to: "/reviews", label: "Reviews" },
  ]},
  { title: "Support", links: [
    { to: "/contact", label: "Contact" },
    { to: "/faq", label: "FAQ" },
    { to: "/care-guide", label: "Care Guide" },
    { to: "/warranty", label: "Warranty" },
    { to: "/shipping", label: "Shipping" },
    { to: "/returns", label: "Returns" },
    { to: "/refund", label: "Refund" },
    { to: "/trade-program", label: "Trade Program" },
  ]},
  { title: "Legal", links: [
    { to: "/privacy", label: "Privacy" },
    { to: "/terms", label: "Terms" },
    { to: "/cookies", label: "Cookie Policy" },
  ]},
] as const;

function SitemapPage() {
  return (
    <>
      <PageHero eyebrow="Index" title="Sitemap" />
      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10">
        {GROUPS.map(g => (
          <div key={g.title}>
            <h2 className="text-xs uppercase tracking-[0.25em] text-primary mb-4">{g.title}</h2>
            <ul className="space-y-2 text-sm">
              {g.links.map(l => <li key={l.to}><Link to={l.to} className="hover:text-primary">{l.label}</Link></li>)}
            </ul>
          </div>
        ))}
        <div className="md:col-span-4">
          <h2 className="text-xs uppercase tracking-[0.25em] text-primary mb-4">Collections</h2>
          <ul className="grid sm:grid-cols-3 md:grid-cols-4 gap-2 text-sm">
            {CATEGORIES.map(c => (
              <li key={c.slug}><Link to="/category/$slug" params={{ slug: c.slug }} className="hover:text-primary">{c.name}</Link></li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}