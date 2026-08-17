import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const FAQS = [
  { q: "How long does a bespoke commission take?", a: "Most pieces are crafted in 6–10 weeks. Complex one-off commissions can take 12–16 weeks. We confirm a delivery window with your written quote." },
  { q: "Do you deliver outside the UK?", a: "Yes — we ship worldwide. International orders are crated and shipped by sea or air freight, with destination duties calculated at quote stage." },
  { q: "Can I provide my own fabric (COM)?", a: "Absolutely. We accept customer's-own-material for most upholstered pieces. Send a sample to the atelier and we'll confirm yardage and suitability." },
  { q: "What warranty do you offer?", a: "All hardwood frames carry a 10-year structural warranty. Upholstery is guaranteed for 5 years against manufacturing defect." },
  { q: "Can I visit the showroom?", a: "Yes — our Mayfair showroom is open Mon–Sat. Walk-ins welcome; booked appointments receive a private consultation." },
  { q: "How is my order packaged?", a: "Every piece is hand-wrapped in acid-free tissue, blanket-wrapped and crated for transit. White-glove install removes all packaging on the day." },
];

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Astley Home Interiors" },
      { name: "description", content: "Answers to common questions about bespoke orders, delivery, warranty and care." },
      { property: "og:title", content: "FAQ — Astley Home Interiors" },
      { property: "og:url", content: "/faq" },
    ],
    links: [{ rel: "canonical", href: "/faq" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: FAQS.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }),
    }],
  }),
  component: FaqPage,
});

function FaqPage() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <>
      <PageHero eyebrow="Help" title="Frequently asked questions" />
      <div className="px-6 lg:px-12 py-16 max-w-3xl mx-auto">
        {FAQS.map((f, i) => (
          <div key={f.q} className="border-b border-border">
            <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between gap-4 py-6 text-left">
              <span className="font-display text-xl">{f.q}</span>
              {open === i ? <Minus className="h-5 w-5 text-primary" /> : <Plus className="h-5 w-5 text-primary" />}
            </button>
            {open === i && <p className="pb-6 -mt-2 text-foreground/75 leading-relaxed">{f.a}</p>}
          </div>
        ))}
      </div>
    </>
  );
}