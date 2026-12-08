/**
 * Builds the horizontal logo lockup used in the site header from the official
 * stacked logo: mandala on the left, "BRITO / odontologia" on the right.
 * The stacked version is unreadable at header height; this keeps every
 * element of the original artwork, only rearranged.
 *
 *   npx tsx scripts/logo-lockup.ts
 */
import sharp from "sharp";
import { join } from "node:path";
import { SRC_DIR } from "./images.ts";

const SRC = join(SRC_DIR, "../brand/brito-odontologia-logo-transparente.webp");
const OUT = join(SRC_DIR, "brito-odontologia-logo-horizontal.png");

// Regions measured on the 701x614 source (alpha > 24).
const MANDALA = { left: 4, top: 4, width: 693, height: 333 };
const WORDMARK = { left: 132, top: 387, width: 402, height: 218 };
const GAP = 44;

const mandala = await sharp(SRC).extract(MANDALA).resize({ height: WORDMARK.height }).png().toBuffer({ resolveWithObject: true });
const wordmark = await sharp(SRC).extract(WORDMARK).png().toBuffer();
const width = mandala.info.width + GAP + WORDMARK.width;

await sharp({ create: { width, height: WORDMARK.height, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
  .composite([
    { input: mandala.data, left: 0, top: 0 },
    { input: wordmark, left: mandala.info.width + GAP, top: 0 },
  ])
  .png({ compressionLevel: 9 })
  .toFile(OUT);

console.log(`✓ ${OUT} (${width}x${WORDMARK.height})`);
