/**
 * Static build for one site: `tsx scripts/build.ts main|invisalign`
 * Output: sites/<id>/dist (served by Cloudflare Workers Static Assets).
 */
import { build } from "esbuild";
import sharp from "sharp";
import { createHash } from "node:crypto";
import { mkdir, rm, writeFile, copyFile, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join, dirname } from "node:path";
import { buildImages, ogImage, CACHE_DIR } from "./images.ts";
import { setManifest, usedImages, startPage, pageImages, meta } from "../shared/templates/images.ts";
import { renderPage } from "../shared/templates/layout.ts";
import { mandalaIcon } from "../shared/templates/mandala.ts";
import { ASSETS, type SiteDef } from "../shared/templates/site.ts";
import { setSchemaOrigin } from "../shared/templates/schema.ts";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const siteId = process.argv[2];
if (siteId !== "main" && siteId !== "invisalign") {
  console.error("Uso: tsx scripts/build.ts main|invisalign");
  process.exit(1);
}
const { site } = (await import(`../sites/${siteId}/src/site.ts`)) as { site: SiteDef };
const DIST = join(ROOT, "sites", siteId, "dist");
const t0 = Date.now();
const buildDate = new Date().toISOString().slice(0, 10);

const out = async (rel: string, data: string | Buffer) => {
  const p = join(DIST, rel);
  await mkdir(dirname(p), { recursive: true });
  await writeFile(p, data);
};
const hash = (s: string | Buffer) => createHash("sha256").update(s).digest("hex").slice(0, 10);

console.log(`▸ build ${site.id} → ${DIST}`);
await rm(DIST, { recursive: true, force: true });
await mkdir(DIST, { recursive: true });

/* 1. images */
const manifest = await buildImages();
setManifest(manifest);

/* 2. CSS + JS */
const TARGET = ["chrome109", "edge109", "firefox115", "safari15.4"];
const themeCss = join(ROOT, "sites", site.id, "src/theme.css");
const css = await build({
  stdin: {
    contents: `@import "./shared/styles/main.css";${existsSync(themeCss) ? `\n@import "./sites/${site.id}/src/theme.css";` : ""}`,
    resolveDir: ROOT,
    loader: "css",
  },
  bundle: true,
  minify: true,
  write: false,
  external: ["/fonts/*"],
  target: TARGET,
  logLevel: "warning",
});
const cssText = css.outputFiles[0]!.text.trim();
const js = await build({
  entryPoints: [join(ROOT, "shared/client/app.ts")],
  bundle: true,
  minify: true,
  format: "esm",
  write: false,
  target: TARGET,
  logLevel: "warning",
});
const jsText = js.outputFiles[0]!.text;
const jsPath = `/assets/app.${hash(jsText)}.js`;
await out(jsPath, jsText);

/* 2b. site-only modules (loaded on demand) and 3D models */
const mod3d = join(ROOT, "sites", site.id, "src/client/aligner3d.ts");
if (existsSync(mod3d)) {
  const m = await build({ entryPoints: [mod3d], bundle: true, minify: true, format: "esm", write: false, target: TARGET, logLevel: "warning", legalComments: "none" });
  const text = m.outputFiles[0]!.text;
  ASSETS.aligner3d = `/assets/aligner3d.${hash(text)}.js`;
  await out(ASSETS.aligner3d, text);
  const glb = await readFile(join(ROOT, "assets/3d/alinhador-invisalign.glb"));
  ASSETS.alignerModel = `/3d/alinhador-invisalign.${hash(glb)}.glb`;
  await out(ASSETS.alignerModel, glb);
  console.log(`  3D: módulo ${(Buffer.byteLength(text) / 1024).toFixed(1)} KB, modelo ${(glb.length / 1024).toFixed(1)} KB`);
}

/* 3. pages */
setSchemaOrigin(site.origin, site.id === "invisalign" ? (u) => `/${u.citySlug}-invisalign/` : (u) => `/${u.citySlug}/`);
const sitemapEntries: { loc: string; priority: number; changefreq: string; images: string[] }[] = [];
for (const page of site.pages) {
  startPage();
  const raw = renderPage(site, page, { css: cssText, js: jsPath, buildDate });
  const htmlOut = raw.replace(/\n\s+/g, "\n").replace(/\n{2,}/g, "\n");
  const file = page.path === "/404" ? "404.html" : join(page.path, "index.html");
  await out(file, htmlOut);
  if (!page.noindex && page.path !== "/404") {
    sitemapEntries.push({ loc: `${site.origin}${page.path}`, priority: page.priority ?? 0.5, changefreq: page.changefreq ?? "monthly", images: pageImages() });
  }
}

/* 4. images used by this site (+ ones referenced from schema) */
for (const n of ["brito-odontologia-logo", "dra-suzi-brito-clinica", "clinica-varginha-recepcao", "clinica-pocos-de-caldas-recepcao"]) meta(n);
let imgCount = 0;
for (const name of usedImages()) {
  for (const w of manifest[name]!.widths) {
    for (const fmt of ["avif", "webp"]) {
      const f = `${name}-${w}.${fmt}`;
      await mkdir(join(DIST, "img"), { recursive: true });
      await copyFile(join(CACHE_DIR, f), join(DIST, "img", f));
      imgCount++;
    }
  }
}

/* 5. Open Graph cards */
const ogNames = new Set([site.ogImage, ...site.pages.map((p) => p.ogImage).filter(Boolean) as string[]]);
await mkdir(join(DIST, "og"), { recursive: true });
for (const n of ogNames) await ogImage(n, join(DIST, "og", `${n}.jpg`));

/* 6. fonts (self-hosted, latin subset) */
await mkdir(join(DIST, "fonts"), { recursive: true });
await copyFile(join(ROOT, "node_modules/@fontsource-variable/montserrat/files/montserrat-latin-wght-normal.woff2"), join(DIST, "fonts/montserrat-latin-wght-normal.woff2"));
await copyFile(join(ROOT, "node_modules/@fontsource/marcellus/files/marcellus-latin-400-normal.woff2"), join(DIST, "fonts/marcellus-latin-400-normal.woff2"));
if (site.id === "invisalign") await copyFile(join(ROOT, "node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2"), join(DIST, "fonts/bricolage-grotesque-latin-wght-normal.woff2"));

/* 7. icons + manifest */
const iconSvg = mandalaIcon();
await out("favicon.svg", iconSvg);
const square = Buffer.from(mandalaIcon("#1F3A4A", "#CE9B4A", false));
await out("favicon-32.png", await sharp(Buffer.from(iconSvg)).resize(32, 32).png().toBuffer());
await out("favicon.ico", await sharp(Buffer.from(iconSvg)).resize(48, 48).png().toBuffer());
await out("apple-touch-icon.png", await sharp(square).resize(180, 180).png().toBuffer());
await out("icon-192.png", await sharp(Buffer.from(iconSvg)).resize(192, 192).png().toBuffer());
await out("icon-512.png", await sharp(Buffer.from(iconSvg)).resize(512, 512).png().toBuffer());
await out("icon-maskable-512.png", await sharp(square).resize(512, 512).png().toBuffer());
await out(
  "site.webmanifest",
  JSON.stringify(
    {
      name: site.name,
      short_name: site.shortName,
      description: site.description,
      lang: "pt-BR",
      start_url: "/",
      display: "standalone",
      background_color: "#ffffff",
      theme_color: site.themeColor,
      icons: [
        { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
        { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
        { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        { src: "/favicon.svg", sizes: "any", type: "image/svg+xml" },
      ],
    },
    null,
    2,
  ),
);

/* 8. sitemap.xml (with images) */
const xmlEsc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${sitemapEntries
  .sort((a, b) => b.priority - a.priority)
  .map(
    (e) => `  <url>
    <loc>${xmlEsc(e.loc)}</loc>
    <lastmod>${buildDate}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority.toFixed(1)}</priority>
${e.images
  .filter((n) => !n.startsWith("brito-odontologia-logo"))
  .map((n) => `    <image:image><image:loc>${site.origin}/img/${n}-${manifest[n]!.widths.at(-1)}.webp</image:loc></image:image>`)
  .join("\n")}
  </url>`,
  )
  .join("\n")}
</urlset>
`;
await out("sitemap.xml", sitemap);

/* 9. robots.txt: open to search engines and AI assistants (GEO) */
await out(
  "robots.txt",
  `# ${site.name}
User-agent: *
Allow: /
Disallow: /api/

# Assistentes e buscadores de IA são bem-vindos (GEO/AEO)
User-agent: GPTBot
Allow: /
User-agent: OAI-SearchBot
Allow: /
User-agent: ChatGPT-User
Allow: /
User-agent: ClaudeBot
Allow: /
User-agent: Claude-SearchBot
Allow: /
User-agent: Claude-User
Allow: /
User-agent: PerplexityBot
Allow: /
User-agent: Perplexity-User
Allow: /
User-agent: Google-Extended
Allow: /
User-agent: Applebot-Extended
Allow: /
User-agent: Bingbot
Allow: /

Sitemap: ${site.origin}/sitemap.xml
`,
);

/* 10. llms.txt */
await out("llms.txt", site.llms());
await out("llms-full.txt", site.llmsFull());

/* 11. headers for static assets (Workers Static Assets `_headers`) */
await out(
  "_headers",
  `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()
  X-Frame-Options: SAMEORIGIN
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  Cross-Origin-Opener-Policy: same-origin-allow-popups

/assets/*
  Cache-Control: public, max-age=31536000, immutable

/fonts/*
  Cache-Control: public, max-age=31536000, immutable
  Access-Control-Allow-Origin: *

/img/*
  Cache-Control: public, max-age=2592000, stale-while-revalidate=86400

/3d/*
  Cache-Control: public, max-age=31536000, immutable
  Content-Type: model/gltf-binary

/og/*
  Cache-Control: public, max-age=604800

/favicon*
  Cache-Control: public, max-age=604800

/*.txt
  Content-Type: text/plain; charset=utf-8
  Cache-Control: public, max-age=3600
`,
);
await out("humans.txt", `/* TEAM */\nCliente: Brito Odontologia\nDesenvolvimento: P12 Digital (https://p12digital.com.br/)\n\n/* SITE */\nÚltima atualização: ${buildDate}\nPadrões: HTML5, CSS3, TypeScript\nHospedagem: Cloudflare Workers\n`);

const kb = (s: string) => (Buffer.byteLength(s) / 1024).toFixed(1);
console.log(`✓ ${site.pages.length} páginas, ${imgCount} variantes de imagem, CSS ${kb(cssText)} KB, JS ${kb(jsText)} KB em ${((Date.now() - t0) / 1000).toFixed(1)}s`);
void readFile;
void existsSync;
