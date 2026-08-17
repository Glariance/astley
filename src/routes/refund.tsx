import { createFileRoute } from "@tanstack/react-router";
import { StubPage } from "@/components/StubPage";
export const Route = createFileRoute("/refund")({
  head: () => ({ meta: [{ title: "Refund Policy — Astley" }], links: [{ rel: "canonical", href: "/refund" }] }),
  component: () => <StubPage eyebrow="Care" title="Refunds" body="Approved returns are refunded to the original payment method within 14 days of receipt at our atelier. Deposits on bespoke commissions are non-refundable once production begins." />,
});