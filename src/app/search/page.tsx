import SearchPage from "@/views/SearchPage";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata("/search", { noIndex: true });

export default function Page() {
  return <SearchPage />;
}
