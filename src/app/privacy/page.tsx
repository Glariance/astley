import PrivacyPage from "@/views/privacyPage";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata("/privacy");

export default function Page() {
  return <PrivacyPage />;
}
