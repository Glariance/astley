import AccountPage from "@/views/AccountPage";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata("/account", { noIndex: true });

export default function Page() {
  return <AccountPage />;
}
