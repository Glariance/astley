import ShopPage from "@/views/ShopPage";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata("/shop");

export default function Page() {
  return <ShopPage />;
}
