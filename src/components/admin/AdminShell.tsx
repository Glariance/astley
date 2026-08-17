"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAdmin, ROLE_LABELS } from "@/lib/admin/useAdmin";
import { useAdminTheme } from "@/lib/admin/theme";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/brand/BrandLogo";
import {
  LayoutDashboard,
  Package,
  FolderTree,
  ShoppingCart,
  Users,
  MessageSquare,
  FileText,
  Settings,
  Moon,
  Sun,
  LogOut,
  Menu,
  X,
  ExternalLink,
} from "lucide-react";
import { useMemo, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ADMIN_LOGIN_PATH } from "@/lib/admin/paths";

const nav = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/categories", label: "Categories", icon: FolderTree },
  { href: "/admin/orders", label: "Orders", icon: ShoppingCart },
  { href: "/admin/customers", label: "Customers", icon: Users },
  { href: "/admin/leads", label: "Leads", icon: MessageSquare },
  { href: "/admin/cms", label: "CMS Pages", icon: FileText },
  { href: "/admin/settings", label: "Settings", icon: Settings },
] as const;

function normalizeAdminPath(path: string) {
  if (!path || path === "/") return "/";
  return path.replace(/\/$/, "");
}

export function AdminShell({ children }: { children: ReactNode }) {
  const { user, roles, signOut } = useAdmin();
  const { theme, toggle } = useAdminTheme();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    router.push(ADMIN_LOGIN_PATH);
  };

  const isActive = (href: string, exact?: boolean) => {
    const current = normalizeAdminPath(pathname);
    const target = normalizeAdminPath(href);
    return exact ? current === target : current === target || current.startsWith(`${target}/`);
  };

  const pageTitle = useMemo(() => {
    const current = normalizeAdminPath(pathname);
    const match = nav.find((item) => isActive(item.href, item.exact));
    return match?.label ?? "Admin";
  }, [pathname]);

  const userInitial = (user?.email?.[0] ?? "A").toUpperCase();

  return (
    <div className="admin-shell min-h-screen w-full bg-background text-foreground flex">
      <aside
        className={cn(
          "fixed lg:sticky top-0 left-0 z-40 flex h-screen w-[17.5rem] shrink-0 flex-col border-r border-primary/10 bg-card/95 shadow-[4px_0_24px_-12px_oklch(0.3_0.04_50_/_0.12)] backdrop-blur-xl transition-transform",
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        )}
      >
        <div className="relative flex h-24 items-center justify-center border-b border-border/60 px-5">
          <Link href="/admin" className="shrink-0">
            <BrandLogo href="" variant="header" imgClassName="h-16 logo-sticky-tint" />
          </Link>
          <button
            type="button"
            className="absolute right-4 rounded-lg p-1.5 text-muted-foreground hover:bg-muted lg:hidden"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="px-4 pt-4">
          <p className="px-3 text-[10px] font-medium uppercase tracking-[0.28em] text-muted-foreground">
            Control centre
          </p>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-3">
          {nav.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href, item.exact);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-300",
                  active
                    ? "bg-primary text-primary-foreground shadow-[var(--shadow-walnut)]"
                    : "text-muted-foreground hover:bg-primary/8 hover:text-foreground",
                )}
              >
                <span
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-lg transition-colors",
                    active ? "bg-primary-foreground/15" : "bg-muted group-hover:bg-primary/10",
                  )}
                >
                  <Icon className="h-4 w-4" />
                </span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-border/60 p-4">
          <div className="rounded-xl border border-border/60 bg-muted/40 p-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground shadow-sm">
                {userInitial}
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-medium text-foreground">{user?.email}</div>
                {roles.length > 0 && (
                  <div className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.18em] text-primary">
                    {roles.map((r) => ROLE_LABELS[r]).join(" · ")}
                  </div>
                )}
              </div>
            </div>
            <Link
              href="/"
              target="_blank"
              className="mt-3 flex items-center justify-center gap-1.5 rounded-lg border border-border/70 bg-background/80 px-3 py-2 text-xs text-muted-foreground transition-colors hover:border-primary/30 hover:text-primary"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              View storefront
            </Link>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border/60 bg-card/75 px-4 backdrop-blur-xl lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="rounded-lg p-2 text-muted-foreground hover:bg-muted lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-muted-foreground">
                Astley Admin
              </p>
              <h1 className="font-display text-lg leading-tight text-foreground">{pageTitle}</h1>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" onClick={toggle} className="rounded-full">
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleSignOut}
              className="rounded-full text-muted-foreground hover:text-destructive"
              title="Sign out"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </header>

        <main data-admin-main className="flex-1 p-4 lg:p-8">{children}</main>
      </div>

      {mobileOpen && (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-ink/50 backdrop-blur-[2px] lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-label="Close menu overlay"
        />
      )}
    </div>
  );
}
