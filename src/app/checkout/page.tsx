import CheckoutPage from "@/views/CheckoutPage";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata("/checkout", { noIndex: true });

export default function Page() {
  return <CheckoutPage />;
}
