import CartPage from "@/views/CartPage";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata("/cart", { noIndex: true });

export default function Page() {
  return <CartPage />;
}
