import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";

export const Route = createFileRoute("/sustainability")({
  head: () => ({
    meta: [
      { title: "Sustainability — Astley Home Interiors" },
      { name: "description", content: "Responsibly sourced materials and pieces built to last a lifetime." },
    ],
    links: [{ rel: "canonical", href: "/sustainability" }],
  }),
  component: SustainabilityPage,
});

function SustainabilityPage() {
  return (
    <>
      <PageHero eyebrow="Our promise" title="Sustainability" sub="Heirloom furniture, made with respect for material and maker." />
      <section className="max-w-3xl mx-auto px-6 py-20 space-y-6 text-foreground/80 leading-relaxed">
        <p>At Astley we believe the most sustainable piece of furniture is one that lasts a lifetime. We work exclusively with FSC-certified timber, natural fibres and traditional joinery — choices that quietly outlast trends.</p>
        <p>Our atelier is powered by 100% renewable electricity and offcuts are reused or recycled. Every piece is built to be repaired, re-upholstered and passed on.</p>
        <p>Where possible we source within the UK and Europe, supporting small mills, tanneries and weavers whose craft we admire.</p>
      </section>
    </>
  );
}