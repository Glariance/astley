import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { SITE, whatsappLink } from "@/lib/site";
import { MapPin, Phone, Mail, MessageCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Showroom — Astley Home Interiors" },
      { name: "description", content: "Visit our Mayfair showroom or send us an enquiry. Bespoke commissions, interior design consultations and trade enquiries welcome." },
      { property: "og:title", content: "Contact — Astley Home Interiors" },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Get in touch" title="We'd love to hear from you." sub="Book a showroom visit, request a quote, or start a bespoke commission." />

      <section className="px-6 lg:px-12 py-20 max-w-screen-xl mx-auto grid lg:grid-cols-[1.2fr_1fr] gap-12">
        <form className="space-y-5" onSubmit={e => { e.preventDefault(); alert("Thank you — we'll be in touch within 24 hours."); }}>
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="First name" name="first" required />
            <Field label="Last name" name="last" required />
            <Field label="Email" name="email" type="email" required />
            <Field label="Phone" name="phone" type="tel" />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">Enquiry type</label>
            <select className="w-full border-b border-primary bg-transparent py-3 outline-none">
              <option>General enquiry</option>
              <option>Bespoke commission</option>
              <option>Interior design consultation</option>
              <option>Trade enquiry</option>
              <option>Press</option>
            </select>
          </div>
          <div>
            <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">How can we help?</label>
            <textarea rows={6} required className="w-full border border-primary bg-transparent p-4 outline-none resize-none" />
          </div>
          <Button type="submit" size="lg" className="w-full uppercase tracking-[0.2em]">Send enquiry</Button>
        </form>

        <aside className="space-y-8">
          <div className="bg-cream p-8">
            <h3 className="font-display text-2xl">The Mayfair Showroom</h3>
            <ul className="mt-6 space-y-4 text-sm">
              <li className="flex gap-3"><MapPin className="h-4 w-4 mt-0.5 text-primary shrink-0" />{SITE.address}</li>
              <li className="flex gap-3"><Phone className="h-4 w-4 mt-0.5 text-primary shrink-0" />{SITE.phone}</li>
              <li className="flex gap-3"><Mail className="h-4 w-4 mt-0.5 text-primary shrink-0" />{SITE.email}</li>
              <li className="flex gap-3"><Clock className="h-4 w-4 mt-0.5 text-primary shrink-0" />{SITE.hours}</li>
            </ul>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm text-primary story-link">
              <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
            </a>
          </div>
          <div className="aspect-[4/3] overflow-hidden bg-cream">
            <iframe
              title="Astley Home Interiors location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2482.0!2d-0.1490!3d51.5114!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sMayfair!5e0!3m2!1sen!2suk!4v1700000000000"
              width="100%" height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </aside>
      </section>
    </>
  );
}

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">{label}</label>
      <input type={type} name={name} required={required} className="w-full border-b border-primary bg-transparent py-3 outline-none" />
    </div>
  );
}