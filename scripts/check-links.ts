/**
 * Verifica, depois do build, se todos os links internos (href, src, srcset,
 * links absolutos para os próprios domínios e âncoras #id) apontam para algo
 * que existe em sites/<id>/dist. Uso: tsx scripts/check-links.ts [main|invisalign]
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { INVISALIGN_ORIGIN, MAIN_ORIGIN } from "../shared/data/business.ts";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const SITES = { main: MAIN_ORIGIN, invisalign: INVISALIGN_ORIGIN } as const;
type SiteId = keyof typeof SITES;

const arg = process.argv[2] as SiteId | undefined;
const ids: SiteId[] = arg ? [arg] : (Object.keys(SITES) as SiteId[]);

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (p.endsWith(".html")) out.push(p);
  }
  return out;
}

function resolveFile(dist: string, pathname: string): string | null {
  const clean = decodeURIComponent(pathname.split(/[?#]/)[0] ?? "");
  const candidates = clean.endsWith("/")
    ? [join(dist, clean, "index.html")]
    : [join(dist, clean), join(dist, clean + ".html"), join(dist, clean, "index.html")];
  return candidates.find((c) => existsSync(c) && statSync(c).isFile()) ?? null;
}

const ids_cache = new Map<string, Set<string>>();
function idsOf(file: string): Set<string> {
  let s = ids_cache.get(file);
  if (!s) {
    s = new Set([...readFileSync(file, "utf8").matchAll(/\sid="([^"]+)"/g)].map((m) => m[1] ?? ""));
    ids_cache.set(file, s);
  }
  return s;
}

let failures = 0;
let checked = 0;

for (const id of ids) {
  const dist = join(ROOT, "sites", id, "dist");
  if (!existsSync(dist)) {
    console.error(`✗ ${id}: dist não existe — rode npm run build:${id}`);
    failures++;
    continue;
  }
  const other = Object.entries(SITES).find(([k]) => k !== id) as [SiteId, string];
  const otherDist = join(ROOT, "sites", other[0], "dist");

  for (const file of walk(dist)) {
    const page = relative(dist, file).replaceAll("\\", "/");
    const src = readFileSync(file, "utf8").replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, "");
    const refs = new Set<string>();
    for (const m of src.matchAll(/\s(?:href|src)="([^"]+)"/g)) refs.add(m[1] ?? "");
    for (const m of src.matchAll(/\scontent="((?:\/|https?:)[^"]*)"/g)) refs.add(m[1] ?? "");
    for (const m of src.matchAll(/\s(?:srcset|imagesrcset)="([^"]+)"/g))
      for (const part of (m[1] ?? "").split(",")) refs.add(part.trim().split(/\s+/)[0] ?? "");

    for (const raw of refs) {
      const ref = raw.replaceAll("&amp;", "&");
      let targetDist: string | null = null;
      let pathname = "";
      if (ref.startsWith("#")) {
        if (ref.length > 1 && !idsOf(file).has(ref.slice(1))) {
          console.error(`✗ ${id}/${page}: âncora ${ref} não existe na página`);
          failures++;
        }
        checked++;
        continue;
      } else if (ref.startsWith("/") && !ref.startsWith("//")) {
        targetDist = dist;
        pathname = ref;
      } else if (ref.startsWith(SITES[id])) {
        targetDist = dist;
        pathname = ref.slice(SITES[id].length) || "/";
      } else if (ref.startsWith(other[1]) && existsSync(otherDist)) {
        targetDist = otherDist;
        pathname = ref.slice(other[1].length) || "/";
      } else continue;

      if (pathname.startsWith("/api/")) continue;
      checked++;
      const hit = resolveFile(targetDist, pathname);
      if (!hit) {
        console.error(`✗ ${id}/${page}: ${ref} não encontrado`);
        failures++;
        continue;
      }
      const hash = pathname.split("#")[1];
      if (hash && hit.endsWith(".html") && !idsOf(hit).has(hash)) {
        console.error(`✗ ${id}/${page}: âncora ${ref} não existe no destino`);
        failures++;
      }
    }
  }
}

if (failures) {
  console.error(`\n${failures} link(s) quebrado(s) em ${checked} verificados.`);
  process.exit(1);
}
console.log(`✓ ${checked} links internos verificados, nenhum quebrado.`);
