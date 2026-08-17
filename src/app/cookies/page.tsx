import CookiesPage from "@/views/cookiesPage";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata("/cookies");

export default function Page() {
  return <CookiesPage />;
}
