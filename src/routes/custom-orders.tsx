import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";

export const Route = createFileRoute("/custom-orders")({
  head: () => ({
    meta: [
      { title: "Custom Orders — Astley Home Interiors" },
      { name: "description", content: "Commission a bespoke piece tailored to your home, in your fabric and finish." },
    ],
    links: [{ rel: "canonical", href: "/custom-orders" }],
  }),
  component: CustomOrdersPage,
});

const STEPS = [
  { n: "01", t: "Consultation", d: "Share your space, brief and inspiration with our design team." },
  { n: "02", t: "Design & Materials", d: "We sketch the piece and curate fabric, timber and finish options." },
  { n: "03", t: "Workshop", d: "Master makers hand-build your commission in our London atelier." },
  { n: "04", t: "White-Glove Delivery", d: "Installed and styled in your home by our specialist team." },
];

function CustomOrdersPage() {
  return (
    <>
      <PageHero eyebrow="Bespoke" title="Custom Orders" sub="A piece designed for your life, made by hand." />
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-10 text-foreground/80 leading-relaxed">
          <p>Every commission begins with a conversation. From a one-of-a-kind sofa to an entire room of made-to-measure furniture, our atelier works closely with you to translate brief into beautifully crafted reality.</p>
          <p>Choose your dimensions, fabric, timber, leg style and finish — we'll handle the rest. Lead times typically range from 6 to 12 weeks depending on complexity.</p>
        </div>
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {STEPS.map(s => (
            <div key={s.n} className="border-t border-border pt-6">
              <div className="text-primary font-display text-3xl">{s.n}</div>
              <h3 className="mt-2 font-display text-xl">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.d}</p>
            </div>
          ))}
        </div>
        <div className="mt-16 text-center">
          <Link to="/contact" className="btn-cta px-7 py-4 text-sm uppercase tracking-[0.2em] inline-flex">Start your commission</Link>
        </div>
      </section>
    </>
  );
}