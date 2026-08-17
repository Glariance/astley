import GalleryPage from "@/views/GalleryPage";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata("/gallery");

export default function Page() {
  return <GalleryPage />;
}
