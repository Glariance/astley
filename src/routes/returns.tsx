import { createFileRoute } from "@tanstack/react-router";
import { StubPage } from "@/components/StubPage";
export const Route = createFileRoute("/returns")({
  head: () => ({ meta: [{ title: "Returns Policy — Astley" }], links: [{ rel: "canonical", href: "/returns" }] }),
  component: () => <StubPage eyebrow="Care" title="Returns" body="Stocked items may be returned within 30 days in original condition. Bespoke and made-to-order commissions are non-returnable but covered by our 10-year warranty." />,
});