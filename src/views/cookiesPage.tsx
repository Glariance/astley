import { PolicyPage } from "@/components/PolicyPage";
import { COOKIES_POLICY } from "@/lib/policy-content";

export default function CookiesPage() {
  return <PolicyPage {...COOKIES_POLICY} />;
}
