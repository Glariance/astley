import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";

export const Route = createFileRoute("/trade-program")({
  head: () => ({
    meta: [
      { title: "Trade Program — Astley Home Interiors" },
      { name: "description", content: "Preferential pricing and dedicated support for interior designers and architects." },
    ],
    links: [{ rel: "canonical", href: "/trade-program" }],
  }),
  component: TradeProgramPage,
});

function TradeProgramPage() {
  return (
    <>
      <PageHero eyebrow="For the trade" title="Trade Program" sub="A partnership built for designers, architects and stylists." />
      <section className="max-w-4xl mx-auto px-6 py-20 space-y-6 text-foreground/80 leading-relaxed">
        <p>The Astley Trade Program offers preferential pricing, dedicated account management, and access to our full library of fabrics, leathers and timbers. Whether you're specifying for a private residence, hospitality project or development, our atelier is at your service.</p>
        <ul className="grid sm:grid-cols-2 gap-4 mt-8 text-sm">
          <li className="border border-border p-5">Tiered trade pricing on every collection</li>
          <li className="border border-border p-5">Dedicated trade account manager</li>
          <li className="border border-border p-5">Bespoke quotations within 48 hours</li>
          <li className="border border-border p-5">Sample library access</li>
          <li className="border border-border p-5">Priority workshop scheduling</li>
          <li className="border border-border p-5">White-glove project delivery</li>
        </ul>
        <div className="pt-8">
          <Link to="/contact" className="btn-cta px-7 py-4 text-sm uppercase tracking-[0.2em] inline-flex">Apply to the program</Link>
        </div>
      </section>
    </>
  );
}