import { createFileRoute } from "@tanstack/react-router";
import { StubPage } from "@/components/StubPage";
export const Route = createFileRoute("/shipping")({
  head: () => ({ meta: [{ title: "Shipping Policy — Astley" }], links: [{ rel: "canonical", href: "/shipping" }] }),
  component: () => <StubPage eyebrow="Logistics" title="Shipping & Delivery" body="UK two-person white-glove delivery included on orders over £1,500. International shipping is crated and quoted per project. Lead times are confirmed at order." />,
});