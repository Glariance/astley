import CareGuidePage from "@/views/CareGuidePage";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata("/care-guide");

export default function Page() {
  return <CareGuidePage />;
}
