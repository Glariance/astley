import type { ImgSrc } from "@/lib/catalog";
import { imgSrc } from "@/lib/img";

type ImageLayout = "hero" | "card" | "category" | "banner" | "thumb";

const SIZES: Record<ImageLayout, string> = {
  hero: "100vw",
  card: "(max-width: 768px) 50vw, 25vw",
  category: "(max-width: 768px) 50vw, 25vw",
  banner: "100vw",
  thumb: "80px",
};

export type OptimizedImageProps = {
  src: ImgSrc;
  alt: string;
  layout?: ImageLayout;
  priority?: boolean;
  className?: string;
  width?: number;
  height?: number;
};

/** Responsive img with sizes + lazy loading defaults. */
export function OptimizedImage({
  src,
  alt,
  layout = "card",
  priority = false,
  className = "",
  width,
  height,
}: OptimizedImageProps) {
  return (
    <img
      src={imgSrc(src)}
      alt={alt}
      width={width}
      height={height}
      sizes={SIZES[layout]}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : "auto"}
      className={className}
    />
  );
}
