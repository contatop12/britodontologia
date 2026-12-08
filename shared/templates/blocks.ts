import { html, esc } from "./html.ts";
import { picture } from "./images.ts";
import { icon } from "./icons.ts";
import { btn, head } from "./components.ts";

/* Home: treatments index with hover image swap */
export interface TxItem {
  title: string;
  text: string;
  image: string;
  alt: string;
  links: { label: string; href: string; external?: boolean }[];
}
export function treatmentsIndex(items: TxItem[], o: { title: string; sub?: string }): string {
  return html`<section class="section section--enamel" id="tratamentos">
  <div class="wrap">
    ${head(o.title, o.sub)}
    <div class="tx" data-tx>
      <ul class="tx-list">
        ${items
          .map(
            (t, i) => `<li class="tx-item${i === 0 ? " is-active" : ""}" data-tx-item="${i}" data-reveal style="--d:${i * 80}ms">
          <div class="tx-mobile-img">${picture(t.image, { alt: "", decorative: true, sizes: "92vw", max: 960 })}</div>
          <h3>${esc(t.title)}</h3><p>${esc(t.text)}</p>
          <div class="tx-links">${t.links.map((l) => `<a class="chip" href="${esc(l.href)}"${l.external ? ' target="_blank" rel="noopener"' : ""}>${esc(l.label)}${icon("arrow")}</a>`).join("")}</div>
        </li>`,
          )
          .join("")}
      </ul>
      <div class="tx-visual" aria-hidden="true">
        ${items.map((t, i) => `<div class="tx-img${i === 0 ? " is-active" : ""}" data-tx-img="${i}">${picture(t.image, { alt: t.alt, sizes: "(min-width: 960px) 46vw, 0px", max: 1280 })}</div>`).join("")}
      </div>
    </div>
  </div>
</section>`;
}

/* Unit page: service cards */
export function serviceCards(items: { title: string; text: string; image: string; href: string; cta?: string; external?: boolean; list?: string[] }[], o: { title: string; sub?: string; id?: string }): string {
  return html`<section class="section" id="${o.id ?? "servicos"}">
  <div class="wrap">
    ${head(o.title, o.sub)}
    <ul class="svc-grid">
      ${items
        .map(
          (s, i) => `<li class="svc" data-reveal style="--d:${i * 90}ms"><a class="svc-link" href="${esc(s.href)}"${s.external ? ' target="_blank" rel="noopener"' : ""}>
        <div class="svc-media">${picture(s.image, { alt: "", decorative: true, sizes: "(min-width: 1100px) 280px, (min-width: 640px) 45vw, 92vw", max: 960 })}</div>
        <div class="svc-body"><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p>${s.list ? `<ul class="ticks">${s.list.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}<span class="svc-cta">${esc(s.cta ?? "Saiba mais")}${icon("arrow")}</span></div>
      </a></li>`,
        )
        .join("")}
    </ul>
  </div>
</section>`;
}

/* Benefits row */
export function benefits(items: { title: string; text: string; icon: string }[], o: { title: string; sub?: string; tone?: string }): string {
  return html`<section class="section ${o.tone ?? ""}">
  <div class="wrap">
    ${head(o.title, o.sub, { center: true })}
    <ul class="benefits">
      ${items.map((b, i) => `<li class="benefit" data-reveal style="--d:${i * 110}ms"><span class="benefit-ic">${icon(b.icon)}</span><h3>${esc(b.title)}</h3><p>${esc(b.text)}</p></li>`).join("")}
    </ul>
  </div>
</section>`;
}

/* Text + image split with feature list */
export function split(o: { title: string; paragraphs: string[]; image: string; alt: string; features?: { title: string; text: string }[]; reverse?: boolean; tone?: string; actions?: string; id?: string }): string {
  return html`<section class="section ${o.tone ?? ""}"${o.id ? ` id="${o.id}"` : ""}>
  <div class="wrap split${o.reverse ? " split--rev" : ""}">
    <div class="split-copy" data-reveal>
      <hr class="gold-rule">
      <h2>${esc(o.title)}</h2>
      ${o.paragraphs.map((p) => `<p>${p}</p>`).join("")}
      ${o.features ? `<ul class="features">${o.features.map((f) => `<li>${icon("check")}<div><strong>${esc(f.title)}</strong><span>${esc(f.text)}</span></div></li>`).join("")}</ul>` : ""}
      ${o.actions ? `<div class="split-actions">${o.actions}</div>` : ""}
    </div>
    <div class="split-media" data-reveal="mask">${picture(o.image, { alt: o.alt, sizes: "(min-width: 900px) 46vw, 92vw", max: 1280 })}</div>
  </div>
</section>`;
}

/* Real cases: sticky stacking cards */
export function cases(items: { title: string; quote: string; name: string; image: string }[], o: { title: string; sub?: string }): string {
  return html`<section class="section" aria-labelledby="casos">
  <div class="wrap">
    ${head(o.title, o.sub, { id: "casos" })}
    <div class="cases">
      ${items
        .map(
          (c, i) => `<article class="case" style="--n:${i}">
        <div class="case-media">${picture(c.image, { alt: `${c.name}, paciente da Brito Odontologia, após o tratamento`, sizes: "(min-width: 900px) 40vw, 92vw", max: 1280 })}</div>
        <div class="case-body"><p class="case-label">Caso ${i + 1} de ${items.length}</p><h3>${esc(c.title)}</h3><blockquote><p>${esc(c.quote)}</p></blockquote><p class="case-name">${esc(c.name)}</p></div>
      </article>`,
        )
        .join("")}
    </div>
  </div>
</section>`;
}

/* Orthodontic types: two columns */
export function types(items: { title: string; image: string; alt: string; features: { title: string; text: string }[] }[], o: { title: string; sub?: string; cta: string }): string {
  return html`<section class="section" id="tipos">
  <div class="wrap">
    ${head(o.title, o.sub)}
    <div class="types">
      ${items
        .map(
          (t, i) => `<article class="type" data-reveal style="--d:${i * 120}ms"><div class="type-media">${picture(t.image, { alt: t.alt, sizes: "(min-width: 900px) 46vw, 92vw", max: 1280 })}</div><div class="type-body"><h3>${esc(t.title)}</h3><ul class="features">${t.features
            .map((f) => `<li>${icon("check")}<div><strong>${esc(f.title)}</strong><span>${esc(f.text)}</span></div></li>`)
            .join("")}</ul>${o.cta}</div></article>`,
        )
        .join("")}
    </div>
  </div>
</section>`;
}

/* Mission / vision / values */
export function mvv(items: { title: string; body: string }[]): string {
  return `<ul class="mvv">${items.map((m, i) => `<li class="mvv-item" data-reveal style="--d:${i * 110}ms"><h3>${esc(m.title)}</h3>${m.body}</li>`).join("")}</ul>`;
}

/* Invisalign vs conventional comparison with mobile toggle */
export function compare(o: { title: string; a: { title: string; items: string[] }; b: { title: string; items: string[] } }): string {
  return html`<section class="section section--enamel" aria-labelledby="comparativo">
  <div class="wrap">
    ${head(o.title, undefined, { center: true, id: "comparativo" })}
    <div class="compare" data-compare data-show="a">
      <div class="compare-toggle" role="tablist" aria-label="Escolha o tipo de tratamento">
        <button type="button" role="tab" aria-selected="true" data-compare-btn="a">${esc(o.a.title)}</button>
        <button type="button" role="tab" aria-selected="false" data-compare-btn="b">${esc(o.b.title)}</button>
        <span class="compare-pill" aria-hidden="true"></span>
      </div>
      <div class="compare-cols">
        <div class="compare-col compare-col--a" data-col="a" data-reveal><h3>${icon("aligner")}${esc(o.a.title)}</h3><ul>${o.a.items.map((x) => `<li>${icon("check")}${esc(x)}</li>`).join("")}</ul></div>
        <div class="compare-col compare-col--b" data-col="b" data-reveal style="--d:120ms"><h3>${icon("tooth")}${esc(o.b.title)}</h3><ul>${o.b.items.map((x) => `<li>${icon("x")}${esc(x)}</li>`).join("")}</ul></div>
      </div>
    </div>
  </div>
</section>`;
}

/* Stepped process with scroll progress line (real sequence: numbered) */
export function process(steps: { title: string; text: string }[], o: { title: string; sub?: string; tone?: string }): string {
  return html`<section class="section ${o.tone ?? ""}" aria-labelledby="processo">
  <div class="wrap process-grid">
    <div class="process-intro">${head(o.title, o.sub, { id: "processo" })}${btn("Agendar avaliação", "#contato", "primary", { icon: "calendar" })}</div>
    <ol class="process" data-process>
      <span class="process-line" aria-hidden="true"><span class="process-fill"></span></span>
      ${steps.map((s, i) => `<li class="step" data-reveal><span class="step-n" aria-hidden="true">${i + 1}</span><div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div></li>`).join("")}
    </ol>
  </div>
</section>`;
}

/* Promo band linking to another site / page */
export function band(o: { title: string; text: string; actions: string; image?: string; alt?: string }): string {
  return html`<section class="band-wrap">
  <div class="wrap band" data-reveal>
    ${o.image ? `<div class="band-media">${picture(o.image, { alt: o.alt ?? "", sizes: "(min-width: 900px) 30vw, 92vw", max: 960 })}</div>` : ""}
    <div class="band-copy"><h2>${esc(o.title)}</h2><p>${esc(o.text)}</p><div class="band-actions">${o.actions}</div></div>
  </div>
</section>`;
}
