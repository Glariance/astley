import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import bannerImg from "@/assets/craftsmanship.jpg";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/showroom")({
  head: () => ({
    meta: [
      { title: "Showroom — Astley Home Interiors" },
      { name: "description", content: "Visit our London showroom by appointment." },
    ],
    links: [{ rel: "canonical", href: "/showroom" }],
  }),
  component: ShowroomPage,
});

function ShowroomPage() {
  return (
    <>
      <PageHero image={bannerImg} eyebrow="Visit" title="The Showroom" sub="Experience the collection in person, by appointment." />
      <section className="max-w-4xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 text-foreground/80 leading-relaxed">
        <div>
          <h2 className="font-display text-2xl text-primary mb-3">Address</h2>
          <p>{SITE.address}</p>
          <h2 className="font-display text-2xl text-primary mt-8 mb-3">Hours</h2>
          <p>{SITE.hours}</p>
          <Link to="/contact" className="mt-8 inline-flex btn-cta px-7 py-4 text-sm uppercase tracking-[0.2em]">Book an appointment</Link>
        </div>
        <div className="aspect-square bg-cream" />
      </section>
    </>
  );
}