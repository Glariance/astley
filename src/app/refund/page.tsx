import RefundPage from "@/views/refundPage";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata("/refund");

export default function Page() {
  return <RefundPage />;
}
