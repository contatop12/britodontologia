/**
 * Responsive image pipeline: assets/images/* -> .cache/img/<name>-<w>.{avif,webp}
 * Incremental: a master is reprocessed only when its size/mtime changes.
 */
import sharp from "sharp";
import { readdir, stat, mkdir, readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join, parse } from "node:path";
import type { ImageMeta } from "../shared/templates/images.ts";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
export const SRC_DIR = join(ROOT, "assets/images");
export const CACHE_DIR = join(ROOT, ".cache/img");
const MANIFEST = join(CACHE_DIR, "manifest.json");
const CANDIDATES = [360, 640, 960, 1280, 1600, 2000];

type Cached = ImageMeta & { key: string };

function widthsFor(w: number): number[] {
  const ws = CANDIDATES.filter((c) => c < w - 80);
  ws.push(Math.min(w, 2000));
  return [...new Set(ws)].sort((a, b) => a - b);
}

async function processOne(file: string, prev?: Cached): Promise<Cached> {
  const src = join(SRC_DIR, file);
  const st = await stat(src);
  const key = `${st.size}-${Math.round(st.mtimeMs)}-v2`;
  const name = parse(file).name;
  if (prev && prev.key === key && prev.widths.every((w) => existsSync(join(CACHE_DIR, `${name}-${w}.avif`)))) return prev;

  const input = sharp(src, { failOn: "none" }).rotate();
  const m = await input.metadata();
  const width = m.width!;
  const height = m.height!;
  const alpha = !!m.hasAlpha;
  const { dominant } = await sharp(src).stats();
  const color = `#${[dominant.r, dominant.g, dominant.b].map((n) => n.toString(16).padStart(2, "0")).join("")}`;
  const widths = widthsFor(width);
  await Promise.all(
    widths.map(async (w) => {
      const base = sharp(src).rotate().resize({ width: w, withoutEnlargement: true });
      await base.clone().avif({ quality: alpha ? 58 : 52, effort: 4 }).toFile(join(CACHE_DIR, `${name}-${w}.avif`));
      await base.clone().webp({ quality: alpha ? 80 : 74, effort: 5, alphaQuality: 90 }).toFile(join(CACHE_DIR, `${name}-${w}.webp`));
    }),
  );
  console.log(`  img ${name} (${widths.join("/")})`);
  return { name, width, height, alpha, color, widths, key };
}

export async function buildImages(): Promise<Record<string, ImageMeta>> {
  await mkdir(CACHE_DIR, { recursive: true });
  const prev: Record<string, Cached> = existsSync(MANIFEST) ? JSON.parse(await readFile(MANIFEST, "utf8")) : {};
  const files = (await readdir(SRC_DIR)).filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f));
  const out: Record<string, Cached> = {};
  // limited concurrency keeps memory predictable
  const queue = [...files];
  const workers = Array.from({ length: 4 }, async () => {
    while (queue.length) {
      const f = queue.shift()!;
      const r = await processOne(f, prev[parse(f).name]);
      out[r.name] = r;
    }
  });
  await Promise.all(workers);
  await writeFile(MANIFEST, JSON.stringify(out, null, 1));
  return out;
}

/** 1200x630 social card cropped from a master. */
export async function ogImage(name: string, dest: string): Promise<void> {
  const file = (await readdir(SRC_DIR)).find((f) => parse(f).name === name);
  if (!file) throw new Error(`OG: imagem ${name} não encontrada`);
  await sharp(join(SRC_DIR, file)).rotate().resize(1200, 630, { fit: "cover", position: "attention" }).flatten({ background: "#ffffff" }).jpeg({ quality: 82, mozjpeg: true }).toFile(dest);
}
