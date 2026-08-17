import FaqPage from "@/views/FaqPage";
import { staticPageMetadata, faqJsonLd } from "@/lib/seo";
import { GLOBAL_FAQS } from "@/lib/seo-content";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata = staticPageMetadata("/faq");

export default function Page() {
  return (
    <>
      <JsonLd data={faqJsonLd(GLOBAL_FAQS)} />
      <FaqPage />
    </>
  );
}
