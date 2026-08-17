import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";

export const Route = createFileRoute("/cookies")({
  head: () => ({ meta: [{ title: "Cookie Policy — Astley Home Interiors" }], links: [{ rel: "canonical", href: "/cookies" }] }),
  component: () => (
    <>
      <PageHero eyebrow="Legal" title="Cookie Policy" />
      <section className="max-w-3xl mx-auto px-6 py-20 space-y-5 text-foreground/80 leading-relaxed">
        <p>This website uses cookies to ensure essential functionality, to remember your preferences and to understand how visitors use the site so we can improve it.</p>
        <p>You can manage cookies in your browser settings at any time. Disabling certain cookies may affect site functionality.</p>
      </section>
    </>
  ),
});