import ShowroomPage from "@/views/ShowroomPage";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata("/showroom");

export default function Page() {
  return <ShowroomPage />;
}
