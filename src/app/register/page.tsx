import RegisterPage from "@/views/RegisterPage";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata("/register", { noIndex: true });

export default function Page() {
  return <RegisterPage />;
}
