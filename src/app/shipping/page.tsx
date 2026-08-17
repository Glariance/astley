import ShippingPage from "@/views/shippingPage";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata("/shipping");

export default function Page() {
  return <ShippingPage />;
}
