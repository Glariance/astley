import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import bannerImg from "@/assets/craftsmanship.jpg";
import craft from "@/assets/craftsmanship.jpg";
import hero from "@/assets/hero-living.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Astley Home Interiors" },
      { name: "description", content: "Three generations of craftsmanship. Meet the Astley atelier and the makers behind every piece." },
      { property: "og:title", content: "About — Astley Home Interiors" },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero image={bannerImg} eyebrow="Our Story" title="Three generations of quiet craftsmanship." sub="From a Sussex workshop in 1962 to a Mayfair atelier today — Astley is family-run, maker-led, and uncompromising on craft." />

      <section className="px-6 lg:px-12 py-20 max-w-screen-xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <img src={craft} alt="Astley maker sanding a walnut tabletop" className="aspect-[4/5] object-cover" loading="lazy" />
        <div>
          <span className="text-xs uppercase tracking-[0.3em] text-primary">The making</span>
          <h2 className="mt-4 font-display text-4xl">The maker's hand, always.</h2>
          <p className="mt-6 text-foreground/80 leading-relaxed">
            Every Astley piece passes through the hands of one of seven master makers. Frames are jointed and dowelled by hand, fabrics are pattern-matched, and finishes are rubbed back over days, not minutes.
          </p>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            We work in solid timbers — walnut, oak and ash — and natural fibres. No flat-pack. No fast furniture. Built to be re-upholstered, refinished and inherited.
          </p>
        </div>
      </section>

      <section className="bg-cream py-20 px-6 lg:px-12">
        <div className="max-w-screen-xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <span className="text-xs uppercase tracking-[0.3em] text-primary">Mission & vision</span>
            <h2 className="mt-4 font-display text-4xl">Furniture you fall harder for, year after year.</h2>
            <p className="mt-6 text-foreground/80 leading-relaxed">
              We exist to make furniture that grows more beautiful with age — pieces that hold the memory of a home. Our vision is a world with fewer, better things.
            </p>
          </div>
          <img src={hero} alt="Astley showroom" className="aspect-[4/5] object-cover order-1 md:order-2" loading="lazy" />
        </div>
      </section>

      <section className="px-6 lg:px-12 py-20 max-w-screen-xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-xs uppercase tracking-[0.3em] text-primary">The atelier</span>
          <h2 className="mt-4 font-display text-4xl">The people behind the pieces.</h2>
        </div>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { name: "Edmund Astley", role: "Founder & Head of Design" },
            { name: "Imogen Astley", role: "Creative Director" },
            { name: "Tomás Reyes", role: "Master Upholsterer" },
            { name: "Hannah Okafor", role: "Head of Interior Design" },
          ].map(p => (
            <div key={p.name} className="text-center">
              <div className="aspect-[4/5] bg-sand" />
              <h3 className="mt-4 font-display text-xl">{p.name}</h3>
              <p className="text-sm text-muted-foreground">{p.role}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}