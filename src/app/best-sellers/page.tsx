import BestSellersPage from "@/views/BestSellersPage";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata("/best-sellers");

export default function Page() {
  return <BestSellersPage />;
}
