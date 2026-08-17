import LoginPage from "@/views/LoginPage";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata("/login", { noIndex: true });

export default function Page() {
  return <LoginPage />;
}
