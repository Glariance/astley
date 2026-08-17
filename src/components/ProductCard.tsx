"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useState } from "react";
import { formatPrice, colorSwatch, type Product } from "@/lib/catalog";
import { OptimizedImage } from "@/components/OptimizedImage";
import { useIsMobile } from "@/hooks/useIsMobile";

export function ProductCard({ p }: { p: Product }) {
  const [activeColor, setActiveColor] = useState(0);
  const isMobile = useIsMobile();
  const currentImg = activeColor % 2 === 0 ? p.image : (p.hoverImage ?? p.image);

  return (
    <Link href={`/product/${p.slug}`} className="group block">
      <div className="relative overflow-hidden bg-cream aspect-[4/5]">
        <OptimizedImage
          src={currentImg}
          alt={p.name}
          layout="card"
          className="h-full w-full object-cover transition-all duration-700 ease-out md:group-hover:scale-105 md:group-hover:opacity-0"
        />
        {p.hoverImage && !isMobile && (
          <OptimizedImage
            src={activeColor % 2 === 0 ? p.hoverImage : p.image}
            alt={`${p.name} – alternate view`}
            layout="card"
            className="absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-700 ease-out group-hover:opacity-100 group-hover:scale-105"
          />
        )}
        {p.badge && (
          <span className="absolute top-3 left-3 z-10 bg-background/95 text-foreground px-2.5 py-1 text-[10px] uppercase tracking-[0.2em]">
            {p.badge}
          </span>
        )}
        <button
          aria-label="Add to wishlist"
          onClick={(e) => {
            e.preventDefault();
          }}
          className="absolute top-2 right-2 z-10 flex h-11 w-11 items-center justify-center bg-background/90 rounded-full md:opacity-0 md:group-hover:opacity-100 transition-opacity hover:text-primary"
        >
          <Heart className="h-4 w-4" />
        </button>
      </div>
      <div className="pt-3 md:pt-4">
        <h3 className="font-display text-base md:text-lg text-foreground leading-snug">{p.name}</h3>
        <p className="mt-1 text-[10px] md:text-xs uppercase tracking-[0.18em] text-muted-foreground line-clamp-1">
          {p.material}
        </p>
        <div className="mt-1.5 md:mt-2 flex items-baseline gap-2">
          <span className="text-sm md:text-base text-primary font-medium">{formatPrice(p)}</span>
          {p.salePrice && (
            <span className="text-xs md:text-sm text-muted-foreground line-through">
              {p.currency}
              {p.price.toLocaleString()}
            </span>
          )}
        </div>
        {p.colors.length > 0 && (
          <div className="mt-2 md:mt-3 flex items-center gap-2">
            {p.colors.slice(0, 6).map((c, i) => (
              <button
                key={c}
                type="button"
                aria-label={`Show in ${c}`}
                title={c}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setActiveColor(i);
                }}
                className={`flex h-11 w-11 md:h-4 md:w-4 items-center justify-center rounded-full border transition-all ${
                  activeColor === i
                    ? "ring-1 ring-offset-2 ring-primary border-primary"
                    : "border-border hover:border-foreground"
                }`}
              >
                <span
                  className="h-5 w-5 md:h-4 md:w-4 rounded-full"
                  style={{ background: colorSwatch(c) }}
                />
              </button>
            ))}
            {p.colors.length > 6 && (
              <span className="text-[10px] text-muted-foreground">+{p.colors.length - 6}</span>
            )}
          </div>
        )}
      </div>
    </Link>
  );
}
