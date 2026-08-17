import ServicesPage from "@/views/ServicesPage";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata("/services");

export default function Page() {
  return <ServicesPage />;
}
