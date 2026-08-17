import Index from "@/views/Index";
import heroLiving from "@/assets/hero-living.webp";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata("/");

export default function Page() {
  const heroUrl = typeof heroLiving === "string" ? heroLiving : heroLiving.src;

  return (
    <>
      <link rel="preload" as="image" href={heroUrl} fetchPriority="high" />
      <Index />
    </>
  );
}
