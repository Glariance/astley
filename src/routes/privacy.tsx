import { createFileRoute } from "@tanstack/react-router";
import { StubPage } from "@/components/StubPage";
export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [{ title: "Privacy Policy — Astley" }], links: [{ rel: "canonical", href: "/privacy" }] }),
  component: () => <StubPage eyebrow="Legal" title="Privacy Policy" body="Astley Home Interiors respects your privacy. We collect only the information needed to fulfil your order, respond to enquiries and improve our service. We never sell your data. Full policy on request." />,
});