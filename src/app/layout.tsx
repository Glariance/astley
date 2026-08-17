import type { Metadata } from "next";
import { Providers } from "./providers";
import { SiteShell } from "./site-shell";
import { montserrat } from "@/lib/fonts";
import { getSiteUrl } from "@/lib/seo";
import { SITE } from "@/lib/site";
import favicon from "@/assets/favicon.png";
import "@/styles.css";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "Astley Home Interiors — Bespoke Luxury Furniture",
    template: "%s | Astley Home Interiors",
  },
  description: SITE.description,
  authors: [{ name: SITE.name }],
  icons: {
    icon: [{ url: favicon.src, type: "image/png" }],
    shortcut: [{ url: favicon.src, type: "image/png" }],
    apple: [{ url: favicon.src, type: "image/png" }],
  },
  openGraph: {
    siteName: SITE.name,
    type: "website",
    locale: "en_GB",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={montserrat.variable}>
      <body suppressHydrationWarning className={montserrat.className}>
        <Providers>
          <SiteShell>{children}</SiteShell>
        </Providers>
      </body>
    </html>
  );
}
