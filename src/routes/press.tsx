import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import bannerImg from "@/assets/craftsmanship.jpg";

export const Route = createFileRoute("/press")({
  head: () => ({ meta: [{ title: "Press — Astley Home Interiors" }], links: [{ rel: "canonical", href: "/press" }] }),
  component: () => (
    <>
      <PageHero image={bannerImg} eyebrow="Featured in" title="Press" sub="A selection of stories and features from across the design world." />
      <section className="max-w-4xl mx-auto px-6 py-20 grid sm:grid-cols-2 gap-6">
        {["House & Garden","Elle Decoration","Vogue Living","Wallpaper*","Architectural Digest","FT How To Spend It"].map(n => (
          <div key={n} className="border border-border p-8 text-center font-display text-xl">{n}</div>
        ))}
      </section>
    </>
  ),
});