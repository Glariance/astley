import ReturnsPage from "@/views/returnsPage";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata("/returns");

export default function Page() {
  return <ReturnsPage />;
}
