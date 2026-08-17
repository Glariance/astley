"use client";

import { imgSrc } from "@/lib/img";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, ShoppingBag, User, Heart, X, ChevronDown, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { SITE } from "@/lib/site";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/utils";
import {
  MAIN_NAV,
  SHOP_MEGA_GROUPS,
  SHOP_MEGA_HIGHLIGHTS,
  STUDIO_MEGA_GROUPS,
  STUDIO_MEGA_SUPPORT,
  isMainNavActive,
  headerUsesLightNav,
  type MegaMenuGroup,
  type MegaMenuId,
  type NavLink,
} from "@/lib/navigation";

function MegaMenuPanel({
  groups,
  highlights,
  support,
  ctaHref,
  ctaLabel,
}: {
  groups: MegaMenuGroup[];
  highlights?: NavLink[];
  support?: NavLink[];
  ctaHref: string;
  ctaLabel: string;
}) {
  return (
    <div className="bg-[#EEE7DB] border border-border shadow-elegant rounded-sm overflow-hidden">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-0">
        {groups.map((group) => (
          <div
            key={group.title}
            className={`p-6 lg:p-7 bg-[#EEE7DB] ${group.featured ? "lg:border-r border-border" : "lg:border-r border-border last:border-r-0"}`}
          >
            <div className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-3">
              {group.title}
            </div>
            <ul className="space-y-2">
              {group.links.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className={`block text-base transition-colors py-0.5 ${
                      link.label.includes("→")
                        ? "text-primary font-medium mt-2"
                        : "text-foreground/80 hover:text-primary"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {(highlights?.length || support?.length) && (
        <div className="border-t border-border px-6 lg:px-7 py-4 flex flex-wrap items-center justify-between gap-4 bg-[#EEE7DB]">
          {highlights && highlights.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Shop</span>
              {highlights.map((l) => (
                <Link key={l.href} href={l.href} className="story-link text-sm">
                  {l.label}
                </Link>
              ))}
            </div>
          )}
          {support && support.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {support.map((l) => (
                <Link key={l.href} href={l.href} className="text-sm text-foreground/70 hover:text-primary transition-colors">
                  {l.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="border-t border-border px-6 py-4 flex justify-center bg-[#EEE7DB]">
        <Link
          href={ctaHref}
          className="btn-cta inline-flex items-center justify-center px-6 py-2.5 text-xs uppercase tracking-[0.2em]"
        >
          {ctaLabel}
        </Link>
      </div>
    </div>
  );
}

function NavMegaItem({
  href,
  label,
  mega,
  pathname,
  open,
  onOpen,
  onClose,
  lightNav,
}: {
  href: string;
  label: string;
  mega: MegaMenuId;
  pathname: string;
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
  lightNav?: boolean;
}) {
  const active = isMainNavActive(pathname, href, mega);

  return (
    <div className="relative" onMouseEnter={onOpen} onMouseLeave={onClose}>
      <Link
        href={href}
        className={cn(
          "story-link flex items-center gap-1",
          active && "is-active",
          lightNav && "text-background/90 hover:text-secondary [&.is-active]:text-secondary",
        )}
      >
        {label}{" "}
        <ChevronDown
          className={`h-5 w-5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </Link>
      <div
        className={[
          "absolute left-1/2 -translate-x-1/2 top-full pt-4",
          mega === "shop" ? "w-[min(92vw,52rem)]" : "w-[min(92vw,36rem)]",
          "transition-all duration-200 ease-out",
          open ? "opacity-100 visible translate-y-0 pointer-events-auto" : "opacity-0 invisible -translate-y-2 pointer-events-none",
        ].join(" ")}
      >
        {mega === "shop" ? (
          <MegaMenuPanel
            groups={SHOP_MEGA_GROUPS}
            highlights={SHOP_MEGA_HIGHLIGHTS}
            ctaHref="/shop"
            ctaLabel="View all collections →"
          />
        ) : (
          <MegaMenuPanel
            groups={STUDIO_MEGA_GROUPS}
            support={STUDIO_MEGA_SUPPORT}
            ctaHref="/about"
            ctaLabel="About Astley →"
          />
        )}
      </div>
    </div>
  );
}

function MobileAccordion({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-border">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between py-3 text-lg text-left"
      >
        {title}
        <ChevronDown className={`h-5 w-5 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className="pb-4 pl-1">{children}</div>}
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState<MegaMenuId | null>(null);
  const [mobileShopOpen, setMobileShopOpen] = useState(false);
  const [mobileStudioOpen, setMobileStudioOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { count } = useCart();
  const pathname = usePathname();

  const atTop = !scrolled;
  const overHero = atTop;
  const lightNav = atTop && headerUsesLightNav(pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setScrolled(window.scrollY > 32);
  }, [pathname]);

  useEffect(() => {
    setOpen(false);
    setMegaOpen(null);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const closeMobile = () => setOpen(false);
  const iconClass = cn(
    "flex h-10 w-10 items-center justify-center transition-colors",
    lightNav ? "text-background/90 hover:text-secondary" : "hover:text-primary",
  );

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,box-shadow] duration-300",
        overHero
          ? "border-b border-transparent bg-transparent shadow-none"
          : "border-b border-border/60 bg-[#EEE7DB] shadow-sm",
      )}
    >
      <div className="hidden md:flex items-center justify-between px-6 lg:px-12 py-1.5 text-xs uppercase tracking-[0.2em] text-muted-foreground border-b border-border/50 bg-[#EEE7DB]">
        <span>Complimentary UK delivery on orders over £1,500</span>
        <div className="flex items-center gap-6">
          <Link href="/trade-program" className="story-link">Trade</Link>
          <Link href="/showroom" className="story-link">Showroom</Link>
          <Link href="/blog" className="story-link">Journal</Link>
          <Link href="/login" className="story-link">Sign in</Link>
        </div>
      </div>

      <div className="relative flex items-center justify-between px-4 md:px-6 lg:px-12 py-2.5 md:py-3">
        <button
          aria-label="Open menu"
          className={cn(
            "md:hidden flex h-10 w-10 -ml-1 items-center justify-center shrink-0 transition-colors",
            lightNav ? "text-background" : "text-foreground",
          )}
          onClick={() => setOpen(true)}
        >
          <Menu className="h-5 w-5" />
        </button>

        <BrandLogo
          href="/"
          variant="footer"
          imgClassName={cn(
            "transition-[filter,height,width] duration-300",
            atTop ? "h-16 md:h-24" : "h-14 md:h-20",
            !lightNav && "logo-sticky-tint",
          )}
          className={cn(
            "absolute left-1/2 top-1/2 transition-all duration-300",
            atTop
              ? "-translate-x-[48%] -translate-y-[46%] md:static md:translate-x-4 md:translate-y-2"
              : "-translate-x-1/2 -translate-y-1/2 md:static md:translate-x-3 md:translate-y-0",
          )}
        />

        <nav className="hidden md:flex items-center gap-8 text-lg">
          {MAIN_NAV.map((item) =>
            "mega" in item && item.mega ? (
              <NavMegaItem
                key={item.href}
                href={item.href}
                label={item.label}
                mega={item.mega}
                pathname={pathname}
                open={megaOpen === item.mega}
                onOpen={() => setMegaOpen(item.mega)}
                onClose={() => setMegaOpen(null)}
                lightNav={lightNav}
              />
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "story-link",
                  isMainNavActive(pathname, item.href) && "is-active",
                  lightNav && "text-background/90 hover:text-secondary [&.is-active]:text-secondary",
                )}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-0.5 md:gap-4 shrink-0">
          <Link href="/search" aria-label="Search" className={iconClass}>
            <Search className="h-5 w-5" />
          </Link>
          <Link href="/account" aria-label="Account" className={cn(iconClass, "hidden md:flex")}>
            <User className="h-5 w-5" />
          </Link>
          <Link href="/wishlist" aria-label="Wishlist" className={cn(iconClass, "hidden md:flex")}>
            <Heart className="h-5 w-5" />
          </Link>
          <Link href="/cart" aria-label="Cart" className={cn(iconClass, "relative")}>
            <ShoppingBag className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-primary text-primary-foreground text-[10px] font-medium flex items-center justify-center">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div className="fixed inset-0 z-[100] md:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
            <div className="absolute inset-0 bg-ink/50" onClick={closeMobile} />
            <aside className="absolute left-0 top-0 flex h-[100dvh] w-[min(88vw,20rem)] flex-col bg-background shadow-elegant animate-fade-in">
              <div className="flex shrink-0 items-center justify-between border-b border-border px-5 py-4">
                <BrandLogo href="/" variant="compact" imgClassName="h-12 logo-sticky-tint" onClick={closeMobile} />
                <button aria-label="Close menu" onClick={closeMobile} className="flex h-11 w-11 items-center justify-center -mr-1">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-4">
                <nav className="flex flex-col">
                  <Link
                    href="/gallery"
                    onClick={closeMobile}
                    className={`story-link block py-3.5 min-h-12 border-b border-border text-lg${pathname === "/gallery" ? " is-active" : ""}`}
                  >
                    Gallery
                  </Link>
                  <Link
                    href="/contact"
                    onClick={closeMobile}
                    className={`story-link block py-3.5 min-h-12 border-b border-border text-lg${pathname === "/contact" ? " is-active" : ""}`}
                  >
                    Contact
                  </Link>

                  <MobileAccordion
                    title="Shop"
                    open={mobileShopOpen}
                    onToggle={() => setMobileShopOpen((v) => !v)}
                  >
                    {SHOP_MEGA_GROUPS.map((group) => (
                      <div key={group.title} className="mb-4">
                        <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                          {group.title}
                        </div>
                        <ul className="space-y-1">
                          {group.links.map((link) => (
                            <li key={link.href + link.label}>
                              <Link
                                href={link.href}
                                onClick={closeMobile}
                                className="flex items-center gap-1 py-1.5 text-base text-foreground/80"
                              >
                                {link.label}
                                {link.label.includes("→") && <ChevronRight className="h-3.5 w-3.5" />}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    <div className="flex flex-wrap gap-x-4 gap-y-2 pt-2 border-t border-border">
                      {SHOP_MEGA_HIGHLIGHTS.map((l) => (
                        <Link key={l.href} href={l.href} onClick={closeMobile} className="text-sm story-link">
                          {l.label}
                        </Link>
                      ))}
                    </div>
                    <Link
                      href="/shop"
                      onClick={closeMobile}
                      className="mt-4 inline-flex text-sm font-medium text-primary"
                    >
                      View all collections →
                    </Link>
                  </MobileAccordion>

                  <MobileAccordion
                    title="Studio"
                    open={mobileStudioOpen}
                    onToggle={() => setMobileStudioOpen((v) => !v)}
                  >
                    {STUDIO_MEGA_GROUPS.map((group) => (
                      <div key={group.title} className="mb-4">
                        <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                          {group.title}
                        </div>
                        <ul className="space-y-1">
                          {group.links.map((link) => (
                            <li key={link.href}>
                              <Link
                                href={link.href}
                                onClick={closeMobile}
                                className="block py-1.5 text-base text-foreground/80"
                              >
                                {link.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    <div className="flex flex-wrap gap-x-4 gap-y-2 pt-2 border-t border-border">
                      {STUDIO_MEGA_SUPPORT.map((l) => (
                        <Link key={l.href} href={l.href} onClick={closeMobile} className="text-sm text-foreground/70">
                          {l.label}
                        </Link>
                      ))}
                    </div>
                  </MobileAccordion>
                </nav>

                <div className="mt-6 pt-4 border-t border-border space-y-2 pb-6">
                  <Link href="/login" onClick={closeMobile} className="block py-2 text-base text-foreground/80">
                    Sign in
                  </Link>
                  <Link href="/account" onClick={closeMobile} className="block py-2 text-base text-foreground/80">
                    My account
                  </Link>
                  <a href={`tel:${SITE.phone}`} className="block py-2 text-base text-foreground/80">
                    {SITE.phone}
                  </a>
                </div>
              </div>
            </aside>
          </div>,
          document.body,
        )}
    </header>
  );
}
