import SitemapPage from "@/views/SitemapPage";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata("/sitemap");

export default function Page() {
  return <SitemapPage />;
}
