import { PolicyPage } from "@/components/PolicyPage";
import { PRIVACY_POLICY } from "@/lib/policy-content";

export default function PrivacyPage() {
  return <PolicyPage {...PRIVACY_POLICY} />;
}
