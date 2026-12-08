/** Minimal HTML templating helpers. Values interpolated with `html` are NOT escaped: use `esc()` for text. */

export type Chunk = string | number | false | null | undefined | Chunk[];

function flat(v: Chunk): string {
  if (v === false || v === null || v === undefined) return "";
  if (Array.isArray(v)) return v.map(flat).join("");
  return String(v);
}

export function html(strings: TemplateStringsArray, ...values: Chunk[]): string {
  let out = "";
  strings.forEach((s, i) => {
    out += s;
    if (i < values.length) out += flat(values[i]);
  });
  return out;
}

const ESC: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
export function esc(s: string | number | undefined | null): string {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ESC[c]!);
}

export function attrs(a: Record<string, string | number | boolean | undefined | null>): string {
  return Object.entries(a)
    .filter(([, v]) => v !== undefined && v !== null && v !== false)
    .map(([k, v]) => (v === true ? ` ${k}` : ` ${k}="${esc(v as string)}"`))
    .join("");
}

export function slugify(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
