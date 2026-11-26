import optimized from "@/data/optimized-images.json";

type Variant = { base: string; widths: number[] };
const MANIFEST = optimized as Record<string, Variant>;

/**
 * Props for an <img> that lets the browser pick a small WebP copy
 * (made by scripts/optimize-images.mjs) instead of the full-size JPEG.
 * `src` stays the original photo as the fallback.
 */
export function responsiveImg(src: string, sizes = "100vw") {
  const v = MANIFEST[src];
  if (!v) return { src };
  return {
    src,
    srcSet: v.widths.map((w) => `${v.base}-${w}.webp ${w}w`).join(", "),
    sizes,
  };
}
