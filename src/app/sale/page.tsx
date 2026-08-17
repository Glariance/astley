import SalePage from "@/views/SalePage";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata("/sale");

export default function Page() {
  return <SalePage />;
}
