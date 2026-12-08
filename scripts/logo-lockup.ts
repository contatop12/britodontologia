/**
 * Builds the logo variants used on the sites from the official stacked logo
 * (assets/brand), keeping every element of the original artwork:
 *
 * - brito-odontologia-logo-horizontal.png: header lockup, mandala on the
 *   left and "BRITO / odontologia" on the right. The stacked version is
 *   unreadable at header height.
 * - brito-odontologia-logo-claro.png: the stacked logo for dark backgrounds
 *   (footer), with the navy "BRITO" turned white and the gold kept.
 *
 *   npx tsx scripts/logo-lockup.ts
 */
import sharp from "sharp";
import { join } from "node:path";
import { SRC_DIR } from "./images.ts";

const SRC = join(SRC_DIR, "../brand/brito-odontologia-logo-transparente.webp");

// ---- Horizontal lockup -------------------------------------------------
// Regions measured on the 701x614 source (alpha > 24).
const MANDALA = { left: 4, top: 4, width: 693, height: 333 };
const WORDMARK = { left: 132, top: 387, width: 402, height: 218 };
const GAP = 44;

const horizontal = join(SRC_DIR, "brito-odontologia-logo-horizontal.png");
const mandala = await sharp(SRC).extract(MANDALA).resize({ height: WORDMARK.height }).png().toBuffer({ resolveWithObject: true });
const wordmark = await sharp(SRC).extract(WORDMARK).png().toBuffer();
const width = mandala.info.width + GAP + WORDMARK.width;

await sharp({ create: { width, height: WORDMARK.height, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
  .composite([
    { input: mandala.data, left: 0, top: 0 },
    { input: wordmark, left: mandala.info.width + GAP, top: 0 },
  ])
  .png({ compressionLevel: 9 })
  .toFile(horizontal);
console.log(`✓ ${horizontal} (${width}x${WORDMARK.height})`);

// ---- Light stacked logo ------------------------------------------------
// The artwork has two inks: gold (red-dominant) and navy (blue-dominant).
// Navy pixels become white with their alpha untouched, so edges stay smooth.
const light = join(SRC_DIR, "brito-odontologia-logo-claro.png");
const { data, info } = await sharp(SRC).trim().ensureAlpha().raw().toBuffer({ resolveWithObject: true });
for (let i = 0; i < data.length; i += 4) {
  if (data[i + 2]! > data[i]! + 20) {
    data[i] = 255;
    data[i + 1] = 255;
    data[i + 2] = 255;
  }
}
await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } }).png({ compressionLevel: 9 }).toFile(light);
console.log(`✓ ${light} (${info.width}x${info.height})`);
