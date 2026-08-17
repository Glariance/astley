import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";

export const Route = createFileRoute("/careers")({
  head: () => ({ meta: [{ title: "Careers — Astley Home Interiors" }], links: [{ rel: "canonical", href: "/careers" }] }),
  component: () => (
    <>
      <PageHero eyebrow="Join us" title="Careers" sub="Craft a career with one of London's leading bespoke furniture houses." />
      <section className="max-w-3xl mx-auto px-6 py-20 space-y-6 text-foreground/80 leading-relaxed">
        <p>We're always interested in hearing from makers, designers and showroom hosts who share our love of craft. Current opportunities are listed below; speculative applications are also welcome.</p>
        <ul className="space-y-3 text-sm">
          <li className="border border-border p-5 flex justify-between"><span>Upholsterer — London Atelier</span><span className="text-muted-foreground">Full-time</span></li>
          <li className="border border-border p-5 flex justify-between"><span>Showroom Host — Mayfair</span><span className="text-muted-foreground">Full-time</span></li>
          <li className="border border-border p-5 flex justify-between"><span>Interior Designer</span><span className="text-muted-foreground">Full-time</span></li>
        </ul>
        <Link to="/contact" className="inline-flex btn-cta px-7 py-4 text-sm uppercase tracking-[0.2em]">Apply now</Link>
      </section>
    </>
  ),
});