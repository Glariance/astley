import BlogIndex from "@/views/BlogIndex";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata("/blog");

export default function Page() {
  return <BlogIndex />;
}
