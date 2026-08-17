import type { StaticImageData } from "next/image";
import defaultBanner from "@/assets/inner-banner.webp";
import { imgSrc } from "@/lib/img";

export function PageHero({
  eyebrow,
  title,
  sub,
  image,
}: {
  eyebrow?: string;
  title: string;
  sub?: string;
  image?: string | StaticImageData;
}) {
  const bg = image ?? defaultBanner;
  return (
    <section className="relative border-b border-border overflow-hidden">
      <img
        src={imgSrc(bg)}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/40 to-black/65" />
      <div className="relative px-6 lg:px-12 pt-24 md:pt-40 pb-20 md:pb-36 max-w-screen-2xl mx-auto text-center">
        {eyebrow && (
          <span className="text-xs uppercase tracking-[0.3em] text-primary-foreground/90">
            {eyebrow}
          </span>
        )}
        <h1 className="mt-4 font-display text-5xl md:text-6xl text-balance text-white drop-shadow-sm">
          {title}
        </h1>
        {sub && (
          <p className="mt-5 max-w-2xl mx-auto text-white/80 leading-relaxed">
            {sub}
          </p>
        )}
      </div>
    </section>
  );
}
