import SustainabilityPage from "@/views/SustainabilityPage";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata("/sustainability");

export default function Page() {
  return <SustainabilityPage />;
}
