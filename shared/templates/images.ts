import { attrs } from "./html.ts";

/** Metadata produced by scripts/images.ts for every master in assets/images. */
export interface ImageMeta {
  name: string;
  width: number;
  height: number;
  color: string;
  alpha: boolean;
  widths: number[];
}

let manifest: Record<string, ImageMeta> = {};
const used = new Set<string>();
const pageUsed = new Set<string>();

/** Starts collecting the images referenced by the page being rendered. */
export function startPage(): void {
  pageUsed.clear();
}
export function pageImages(): string[] {
  return [...pageUsed];
}

export function setManifest(m: Record<string, ImageMeta>): void {
  manifest = m;
  used.clear();
}

export function usedImages(): string[] {
  return [...used];
}

export function meta(name: string): ImageMeta {
  const m = manifest[name];
  if (!m) throw new Error(`Imagem não encontrada no manifesto: ${name}`);
  used.add(name);
  pageUsed.add(name);
  return m;
}

export function imgUrl(name: string, width?: number, fmt: "webp" | "avif" = "webp"): string {
  const m = meta(name);
  const w = width ? m.widths.reduce((best, x) => (Math.abs(x - width) < Math.abs(best - width) ? x : best), m.widths[0]!) : m.widths[m.widths.length - 1]!;
  return `/img/${name}-${w}.${fmt}`;
}

export interface ImgOpts {
  alt: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
  /** Max width to offer in srcset (saves bytes for small slots). */
  max?: number;
  style?: string;
  decorative?: boolean;
}

/** Responsive <picture> with AVIF + WebP, intrinsic size and dominant-colour placeholder. */
export function picture(name: string, o: ImgOpts): string {
  const m = meta(name);
  const ws = m.widths.filter((w) => !o.max || w <= o.max);
  if (!ws.length) ws.push(m.widths[0]!);
  const set = (fmt: string) => ws.map((w) => `/img/${name}-${w}.${fmt} ${w}w`).join(", ");
  const fallbackW = ws.find((w) => w >= 800) ?? ws[ws.length - 1]!;
  const sizes = o.sizes ?? "100vw";
  const style = [`--ph:${m.color}`, o.style].filter(Boolean).join(";");
  return `<picture${attrs({ class: o.className })}><source type="image/avif" srcset="${set("avif")}" sizes="${sizes}"><img${attrs({
    src: `/img/${name}-${fallbackW}.webp`,
    srcset: set("webp"),
    sizes,
    width: m.width,
    height: m.height,
    alt: o.decorative ? "" : o.alt,
    loading: o.priority ? "eager" : "lazy",
    decoding: o.priority ? "sync" : "async",
    fetchpriority: o.priority ? "high" : undefined,
    style,
  })}></picture>`;
}

/** Preload hint for an LCP image (matches the srcset used by `picture`). */
export function preloadImage(name: string, sizes: string, max?: number): string {
  const m = meta(name);
  const ws = m.widths.filter((w) => !max || w <= max);
  return `<link rel="preload" as="image" type="image/avif" imagesrcset="${ws.map((w) => `/img/${name}-${w}.avif ${w}w`).join(", ")}" imagesizes="${sizes}" fetchpriority="high">`;
}
