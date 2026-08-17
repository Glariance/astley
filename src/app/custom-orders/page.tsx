import CustomOrdersPage from "@/views/CustomOrdersPage";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata("/custom-orders");

export default function Page() {
  return <CustomOrdersPage />;
}
