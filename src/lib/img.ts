/** Resolve Next.js static image imports for plain <img> tags. */
export function imgSrc(src: string | { src: string }): string {
  return typeof src === "string" ? src : src.src;
}
