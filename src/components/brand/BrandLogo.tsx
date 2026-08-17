import Link from "next/link";
import type { ImgSrc } from "@/lib/catalog";
import { imgSrc } from "@/lib/img";
import { BRAND, type BrandLogoVariant } from "@/lib/brand";
import footerLogo from "@/assets/footer-logo-white.webp";

/** Same brand mark for all variants — light/dark contrast is handled with CSS tint. */
const SIZES: Record<BrandLogoVariant, { img: ImgSrc; h: string }> = {
  header: { img: footerLogo, h: "h-14 md:h-20" },
  compact: { img: footerLogo, h: "h-12" },
  footer: { img: footerLogo, h: "h-20 md:h-28" },
};

type BrandLogoProps = {
  variant?: BrandLogoVariant;
  href?: string;
  className?: string;
  imgClassName?: string;
  onClick?: () => void;
};

export function BrandLogo({
  variant = "header",
  href = "/",
  className = "",
  imgClassName,
  onClick,
}: BrandLogoProps) {
  const { img, h } = SIZES[variant];

  const content = (
    <span className={`brand-lockup inline-flex ${className}`}>
      <img
        src={imgSrc(img)}
        alt={`${BRAND.name} ${BRAND.descriptor}`}
        className={`${imgClassName ?? h} w-auto object-contain`}
      />
    </span>
  );

  if (!href) return content;

  return (
    <Link href={href} onClick={onClick} aria-label={`${BRAND.name} ${BRAND.descriptor} — Home`} className="shrink-0">
      {content}
    </Link>
  );
}
