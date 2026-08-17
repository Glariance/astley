import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import hero from "@/assets/hero-living.jpg";

const SERVICES = [
  { title: "Residential Interior Design", text: "End-to-end interiors for private homes — from concept and space planning to procurement and styling." },
  { title: "Commercial Interior Design", text: "Hospitality, retail and workplace interiors that balance brand and atmosphere." },
  { title: "Furniture Customisation", text: "Adjust dimensions, materials, fabrics and finishes on any piece in the collection." },
  { title: "Space Planning", text: "Architectural drawings and 3D visualisations that get the layout right before the spend." },
  { title: "Consultation Services", text: "One-off sessions with our design team — in-showroom or at your home." },
];

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Interior Design Services — Astley Home Interiors" },
      { name: "description", content: "Residential and commercial interior design, bespoke furniture commissions and space planning by Astley." },
      { property: "og:title", content: "Interior Design Services — Astley" },
      { property: "og:url", content: "/services" },
      { property: "og:image", content: hero },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Studio services" title="Considered interiors, made measurable." sub="From a single room to a full home, our in-house design team will guide you from first sketch to final styling." />
      <section className="px-6 lg:px-12 py-20 max-w-screen-xl mx-auto grid md:grid-cols-2 gap-x-12 gap-y-10">
        {SERVICES.map((s, i) => (
          <div key={s.title} className="border-t border-border pt-8">
            <div className="text-xs uppercase tracking-[0.25em] text-primary">0{i + 1}</div>
            <h2 className="mt-3 font-display text-3xl">{s.title}</h2>
            <p className="mt-4 text-foreground/75 leading-relaxed">{s.text}</p>
          </div>
        ))}
      </section>
      <section className="bg-ink text-background py-20">
        <div className="px-6 lg:px-12 max-w-2xl mx-auto text-center">
          <h2 className="font-display text-4xl md:text-5xl text-balance">Ready to begin?</h2>
          <p className="mt-5 text-background/70">Book a complimentary 30-minute discovery call with our design team.</p>
          <Link to="/contact" className="mt-8 inline-block btn-cta px-8 py-4 text-sm uppercase tracking-[0.2em]">Start your project</Link>
        </div>
      </section>
    </>
  );
}