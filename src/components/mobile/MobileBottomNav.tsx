"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Images, FileText, Phone } from "lucide-react";

const LINKS = [
  { href: "/shop", label: "Shop", icon: ShoppingBag, match: ["/shop", "/category", "/product", "/best-sellers", "/new-arrivals", "/sale"] },
  { href: "/gallery", label: "Gallery", icon: Images, match: ["/gallery"] },
  { href: "/#request-quote", label: "Quote", icon: FileText, match: [] },
  { href: "/contact", label: "Contact", icon: Phone, match: ["/contact", "/showroom"] },
] as const;

function isActive(pathname: string, href: string, prefixes: readonly string[]) {
  if (href === "/#request-quote") return pathname === "/" || pathname === "";
  const path = href.split("#")[0];
  if (pathname === path) return true;
  return prefixes.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-border bg-background/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)]"
      aria-label="Quick navigation"
    >
      <div className="grid grid-cols-4 h-14 max-w-screen-sm mx-auto">
        {LINKS.map(({ href, label, icon: Icon, match }) => {
          const active = isActive(pathname, href, match);
          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-col items-center justify-center gap-0.5 min-h-[3.5rem] text-[10px] uppercase tracking-[0.12em] transition-colors ${
                active ? "text-primary" : "text-muted-foreground"
              }`}
            >
              <Icon className="h-5 w-5" strokeWidth={active ? 2.25 : 1.75} />
              <span>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
