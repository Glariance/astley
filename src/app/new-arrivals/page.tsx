import NewArrivalsPage from "@/views/NewArrivalsPage";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata("/new-arrivals");

export default function Page() {
  return <NewArrivalsPage />;
}
