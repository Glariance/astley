import WarrantyPage from "@/views/warrantyPage";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata("/warranty");

export default function Page() {
  return <WarrantyPage />;
}
