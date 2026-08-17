import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { Star } from "lucide-react";

export const Route = createFileRoute("/reviews")({
  head: () => ({ meta: [{ title: "Reviews — Astley Home Interiors" }], links: [{ rel: "canonical", href: "/reviews" }] }),
  component: ReviewsPage,
});

const REVIEWS = [
  { n: "Eleanor M.", r: "Our bespoke curved sofa is the soul of our living room. The craftsmanship is extraordinary." },
  { n: "James & Olivia", r: "From the first consultation to delivery, Astley was meticulous. The dining table will be with us for life." },
  { n: "Priya S.", r: "Beautifully made bed, perfectly fitted to our brief. The fabric choices alone were worth the visit to the showroom." },
  { n: "David R.", r: "A truly bespoke service. They understood exactly what we wanted before we did." },
];

function ReviewsPage() {
  return (
    <>
      <PageHero eyebrow="Client stories" title="Reviews" sub="What our clients say about commissioning with Astley." />
      <section className="max-w-4xl mx-auto px-6 py-20 grid sm:grid-cols-2 gap-8">
        {REVIEWS.map(r => (
          <div key={r.n} className="border border-border p-8">
            <div className="flex gap-1 text-primary">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}</div>
            <p className="mt-4 italic text-foreground/80 leading-relaxed">"{r.r}"</p>
            <div className="mt-4 text-xs uppercase tracking-[0.2em] text-muted-foreground">{r.n}</div>
          </div>
        ))}
      </section>
    </>
  );
}