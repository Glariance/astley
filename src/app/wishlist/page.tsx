import WishlistPage from "@/views/WishlistPage";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata("/wishlist", { noIndex: true });

export default function Page() {
  return <WishlistPage />;
}
