import PressPage from "@/views/pressPage";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata("/press");

export default function Page() {
  return <PressPage />;
}
