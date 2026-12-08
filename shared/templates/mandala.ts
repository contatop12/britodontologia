/**
 * Procedural lotus mandala inspired by the Brito Odontologia logo.
 * Every stroke uses pathLength=1 so CSS can "draw" it layer by layer.
 */

const C = 130;
const r2 = (n: number) => Math.round(n * 100) / 100;

function pt(r: number, deg: number): [number, number] {
  const a = ((deg - 90) * Math.PI) / 180;
  return [r2(C + r * Math.cos(a)), r2(C + r * Math.sin(a))];
}

function petal(r1: number, r2_: number, theta: number, spread: number): string {
  const b = pt(r1, theta);
  const t = pt(r2_, theta);
  const span = r2_ - r1;
  const c1 = pt(r1 + span * 0.28, theta - spread);
  const c2 = pt(r1 + span * 0.78, theta - spread * 0.55);
  const c3 = pt(r1 + span * 0.78, theta + spread * 0.55);
  const c4 = pt(r1 + span * 0.28, theta + spread);
  return `M${b}C${c1} ${c2} ${t}C${c3} ${c4} ${b}`.replace(/,/g, " ").replace(/(\d) (-?\d)/g, "$1 $2");
}

function ring(count: number, fn: (deg: number, i: number) => string, offset = 0): string {
  let d = "";
  for (let i = 0; i < count; i++) d += fn(offset + (360 / count) * i, i);
  return d;
}

function scallops(r: number, depth: number, count: number): string {
  let d = "";
  for (let i = 0; i < count; i++) {
    const a1 = (360 / count) * i;
    const a2 = (360 / count) * (i + 1);
    const p1 = pt(r, a1);
    const p2 = pt(r, a2);
    const mid = pt(r + depth, (a1 + a2) / 2);
    d += `M${p1}Q${mid} ${p2}`;
  }
  return d.replace(/,/g, " ");
}

function rays(r1: number, r2_: number, count: number): string {
  let d = "";
  for (let i = 0; i < count; i++) {
    const a = (360 / count) * i;
    const long = i % 2 === 0;
    const p1 = pt(r1, a);
    const p2 = pt(long ? r2_ : r1 + (r2_ - r1) * 0.55, a);
    d += `M${p1}L${p2}`;
  }
  return d.replace(/,/g, " ");
}

function dots(r: number, count: number, size: number, offset = 0): string {
  let s = "";
  for (let i = 0; i < count; i++) {
    const [x, y] = pt(r, offset + (360 / count) * i);
    s += `<circle cx="${x}" cy="${y}" r="${size}"/>`;
  }
  return s;
}

type Layer = { kind: "circle"; r: number } | { kind: "path"; d: string; thin?: boolean };

function layers(): Layer[] {
  return [
    { kind: "circle", r: 12 },
    { kind: "path", d: ring(8, (a) => petal(14, 38, a, 20)) },
    { kind: "path", d: ring(8, (a) => petal(20, 50, a, 15), 22.5) },
    { kind: "circle", r: 54 },
    { kind: "path", d: ring(16, (a) => petal(58, 92, a, 9.5)) },
    { kind: "path", d: ring(16, (a) => petal(64, 84, a, 5)) },
    { kind: "path", d: ring(16, (a) => petal(62, 104, a, 7.5), 11.25) },
    { kind: "circle", r: 108 },
    { kind: "path", d: scallops(108, 7, 32) },
    { kind: "path", d: rays(119, 128, 64), thin: true },
  ];
}

function dotLayer(): string {
  return dots(6, 1, 4) + dots(57, 16, 1.4, 11.25) + dots(114, 32, 1.1, 5.625);
}

export interface MandalaOpts {
  className?: string;
  /** Adds the draw-in animation (class m-draw). */
  draw?: boolean;
}

export function mandala(o: MandalaOpts = {}): string {
  const body = layers()
    .map((l, i) =>
      l.kind === "circle"
        ? `<circle class="m-p" style="--i:${i}" cx="${C}" cy="${C}" r="${l.r}" pathLength="1"/>`
        : `<path class="m-p${l.thin ? " m-thin" : ""}" style="--i:${i}" pathLength="1" d="${l.d}"/>`,
    )
    .join("");
  const cls = ["mandala", o.draw ? "m-draw" : "", o.className ?? ""].filter(Boolean).join(" ");
  return `<svg class="${cls}" viewBox="0 0 260 260" aria-hidden="true" focusable="false"><g class="m-rot">${body}<g class="m-dots">${dotLayer()}</g></g></svg>`;
}

/** Standalone SVG used as favicon / app icon. */
export function mandalaIcon(bg = "#1F3A4A", stroke = "#CE9B4A", rounded = true): string {
  const body = layers()
    .map((l) => (l.kind === "circle" ? `<circle cx="${C}" cy="${C}" r="${l.r}"/>` : `<path d="${l.d}"${l.thin ? ' stroke-width="3"' : ""}/>`))
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 260"><rect width="260" height="260"${rounded ? ' rx="58"' : ""} fill="${bg}"/><g transform="translate(130 130) scale(.84) translate(-130 -130)"><g fill="none" stroke="${stroke}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">${body}</g><g fill="${stroke}">${dotLayer()}</g></g></svg>`;
}
