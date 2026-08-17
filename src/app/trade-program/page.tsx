import TradeProgramPage from "@/views/TradeProgramPage";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata("/trade-program");

export default function Page() {
  return <TradeProgramPage />;
}
