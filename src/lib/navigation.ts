/** Primary top-level navigation — keep visible items minimal. */
export const MAIN_NAV = [
  { href: "/shop", label: "Shop", mega: "shop" as const },
  { href: "/gallery", label: "Gallery" },
  { href: "/services", label: "Studio", mega: "studio" as const },
  { href: "/contact", label: "Contact" },
] as const;

export type MegaMenuId = "shop" | "studio";

export type NavLink = { href: string; label: string };

export type MegaMenuGroup = {
  title: string;
  links: NavLink[];
  featured?: boolean;
};

/** Shop mega-menu — grouped collections with top sellers surfaced first. */
export const SHOP_MEGA_GROUPS: MegaMenuGroup[] = [
  {
    title: "Most Popular",
    featured: true,
    links: [
      { href: "/category/bespoke-sofa", label: "Bespoke Sofa" },
      { href: "/category/beds", label: "Beds" },
      { href: "/category/dining-tables", label: "Dining Tables" },
      { href: "/category/sofa", label: "Sofa" },
    ],
  },
  {
    title: "Living",
    links: [
      { href: "/category/arm-chairs", label: "Arm Chairs" },
      { href: "/category/recliners", label: "Recliners" },
      { href: "/category/coffee-tables", label: "Coffee Tables" },
      { href: "/shop", label: "All living room →" },
    ],
  },
  {
    title: "Bedroom",
    links: [
      { href: "/category/mattress", label: "Mattress" },
      { href: "/category/chest-of-drawers", label: "Chest of Drawers" },
      { href: "/category/dressing-tables", label: "Dressing Tables" },
      { href: "/category/beds", label: "All beds →" },
    ],
  },
  {
    title: "Dining",
    links: [
      { href: "/category/dining-sets", label: "Dining Sets" },
      { href: "/category/dining-chairs", label: "Dining Chairs" },
      { href: "/category/dining-tables", label: "All dining →" },
    ],
  },
];

export const SHOP_MEGA_HIGHLIGHTS: NavLink[] = [
  { href: "/best-sellers", label: "Best Sellers" },
  { href: "/new-arrivals", label: "New Arrivals" },
  { href: "/sale", label: "Sale" },
  { href: "/custom-orders", label: "Custom Orders" },
];

/** Studio mega-menu — brand, design services, and secondary pages. */
export const STUDIO_MEGA_GROUPS: MegaMenuGroup[] = [
  {
    title: "The Atelier",
    links: [
      { href: "/about", label: "About Astley" },
      { href: "/services", label: "Interior Design" },
      { href: "/showroom", label: "Showroom" },
      { href: "/trade-program", label: "Trade Program" },
    ],
  },
  {
    title: "Discover",
    links: [
      { href: "/blog", label: "Journal" },
      { href: "/press", label: "Press" },
      { href: "/reviews", label: "Reviews" },
      { href: "/care-guide", label: "Care Guide" },
    ],
  },
];

export const STUDIO_MEGA_SUPPORT: NavLink[] = [
  { href: "/faq", label: "FAQ" },
  { href: "/sustainability", label: "Sustainability" },
  { href: "/careers", label: "Careers" },
];

const SHOP_ACTIVE_PREFIXES = [
  "/shop",
  "/category",
  "/product",
  "/new-arrivals",
  "/best-sellers",
  "/sale",
  "/custom-orders",
] as const;

const STUDIO_ACTIVE_PREFIXES = [
  "/about",
  "/services",
  "/showroom",
  "/trade-program",
  "/blog",
  "/press",
  "/reviews",
  "/care-guide",
  "/faq",
  "/sustainability",
  "/careers",
] as const;

export function isShopNavActive(pathname: string) {
  return SHOP_ACTIVE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

export function isStudioNavActive(pathname: string) {
  return STUDIO_ACTIVE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

export function isMainNavActive(pathname: string, href: string, mega?: MegaMenuId) {
  if (mega === "shop") return isShopNavActive(pathname);
  if (mega === "studio") return isStudioNavActive(pathname);
  if (href === "/gallery") return pathname === "/gallery" || pathname.startsWith("/gallery/");
  if (href === "/contact") return pathname === "/contact" || pathname.startsWith("/contact/");
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Light header text/logo when transparent over a dark hero image. */
export function headerUsesLightNav(pathname: string) {
  const path = pathname.replace(/\/$/, "") || "/";
  if (path.startsWith("/product") || path.startsWith("/admin")) return false;
  return true;
}
