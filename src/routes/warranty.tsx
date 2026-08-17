import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";

export const Route = createFileRoute("/warranty")({
  head: () => ({ meta: [{ title: "Warranty — Astley Home Interiors" }], links: [{ rel: "canonical", href: "/warranty" }] }),
  component: () => (
    <>
      <PageHero eyebrow="Our promise" title="Warranty" sub="Every Astley piece is built to last — and guaranteed accordingly." />
      <section className="max-w-3xl mx-auto px-6 py-20 space-y-5 text-foreground/80 leading-relaxed">
        <p>We offer a 10-year structural warranty on all bespoke frames and a 2-year warranty on upholstery, mechanisms and finishes against manufacturing defects.</p>
        <p>Should anything ever go wrong, our atelier will repair, replace or remake — your piece is in our care for life.</p>
      </section>
    </>
  ),
});