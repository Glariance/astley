import { PolicyPage } from "@/components/PolicyPage";
import { SHIPPING_POLICY } from "@/lib/policy-content";

export default function ShippingPage() {
  return <PolicyPage {...SHIPPING_POLICY} />;
}
