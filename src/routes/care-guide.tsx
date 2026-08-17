import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";

export const Route = createFileRoute("/care-guide")({
  head: () => ({
    meta: [
      { title: "Care Guide — Astley Home Interiors" },
      { name: "description", content: "How to care for your hand-crafted Astley furniture." },
    ],
    links: [{ rel: "canonical", href: "/care-guide" }],
  }),
  component: CareGuidePage,
});

const SECTIONS = [
  { t: "Upholstery", d: "Vacuum weekly with a soft brush attachment. Rotate cushions to ensure even wear. Address spills immediately by blotting with a clean, dry cloth." },
  { t: "Solid Timber", d: "Dust with a soft, dry cloth. Avoid direct sunlight and radiators. Oil-finished surfaces benefit from a light re-oiling once a year." },
  { t: "Leather", d: "Dust regularly and condition with a specialist leather cream every 6–12 months. Keep away from heat sources to prevent drying." },
  { t: "Stone & Marble", d: "Wipe with a damp cloth and pH-neutral soap. Reseal porous stone annually to protect against staining." },
];

function CareGuidePage() {
  return (
    <>
      <PageHero eyebrow="Made to last" title="Care Guide" sub="Simple rituals to keep your Astley pieces beautiful for generations." />
      <section className="max-w-4xl mx-auto px-6 py-20 space-y-10">
        {SECTIONS.map(s => (
          <div key={s.t} className="border-t border-border pt-6">
            <h2 className="font-display text-2xl text-primary">{s.t}</h2>
            <p className="mt-3 text-foreground/80 leading-relaxed">{s.d}</p>
          </div>
        ))}
      </section>
    </>
  );
}