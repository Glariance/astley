import ReviewsPage from "@/views/ReviewsPage";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata("/reviews");

export default function Page() {
  return <ReviewsPage />;
}
