import { createFileRoute } from "@tanstack/react-router";
import { StubPage } from "@/components/StubPage";
export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [{ title: "Terms & Conditions — Astley" }], links: [{ rel: "canonical", href: "/terms" }] }),
  component: () => <StubPage eyebrow="Legal" title="Terms & Conditions" body="By placing an order you agree to our standard terms covering pricing, lead times, deposits, cancellation, ownership and warranty. Bespoke orders require a 50% deposit." />,
});