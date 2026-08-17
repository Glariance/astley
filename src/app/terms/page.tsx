import TermsPage from "@/views/termsPage";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata("/terms");

export default function Page() {
  return <TermsPage />;
}
