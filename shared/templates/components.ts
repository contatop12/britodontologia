import { html, esc, attrs } from "./html.ts";
import { picture } from "./images.ts";
import { icon } from "./icons.ts";
import { mandala } from "./mandala.ts";
import { UNITS, UNIT_LIST, BRAND, DOCTOR, waLink, type Unit, type UnitId } from "../data/business.ts";
import type { Testimonial, Review, Faq, Specialty } from "../data/content.ts";

/* ---------------- Buttons ---------------- */
type Variant = "primary" | "gold" | "ghost" | "light" | "wa" | "link";
export function btn(label: string, href: string, variant: Variant = "primary", o: { icon?: string; external?: boolean; size?: "sm" | "lg"; attrs?: Record<string, string> } = {}): string {
  const cls = `btn btn--${variant}${o.size ? ` btn--${o.size}` : ""}`;
  const ext = o.external ? ' target="_blank" rel="noopener"' : "";
  const extra = o.attrs ? attrs(o.attrs) : "";
  return `<a class="${cls}" href="${esc(href)}"${ext}${extra}>${o.icon ? icon(o.icon) : ""}<span>${esc(label)}</span></a>`;
}

export function waBtn(unit: Unit, label = "Agendar pelo WhatsApp", variant: Variant = "wa", text?: string): string {
  return btn(label, waLink(unit, text), variant, { icon: "whatsapp", external: true, attrs: { "data-track": `whatsapp_${unit.id}` } });
}

/** Splits a headline into masked words for the load-in animation. */
export function splitWords(text: string): string {
  return text
    .split(/\s+/)
    .map((w, i) => `<span class="w"><span style="--wi:${i}">${esc(w)}</span></span>`)
    .join(" ");
}

/* ---------------- Breadcrumbs ---------------- */
export interface Crumb {
  name: string;
  path: string;
}
export function breadcrumbs(items: Crumb[]): string {
  if (items.length < 2) return "";
  return `<nav class="crumbs" aria-label="Você está em"><ol>${items
    .map((c, i) => (i === items.length - 1 ? `<li aria-current="page">${esc(c.name)}</li>` : `<li><a href="${esc(c.path)}">${esc(c.name)}</a></li>`))
    .join("")}</ol></nav>`;
}

/* ---------------- Heroes ---------------- */
export interface HeroOpts {
  title: string;
  lead: string;
  crumbs?: Crumb[];
  actions: string;
  facts?: { icon: string; text: string }[];
  visual: "doctor" | "doctor-invisalign" | { image: string; alt: string };
  note?: boolean;
  tone?: "default" | "enamel";
}

export function hero(o: HeroOpts): string {
  const visual =
    typeof o.visual === "string"
      ? `<div class="hero-visual hero-visual--cutout">${mandala({ draw: true, className: "hero-mandala" })}${picture(o.visual === "doctor" ? "dra-suzi-brito-dentista" : "dra-suzi-brito-invisalign", {
          alt: "Dra. Suzi Brito, cirurgiã-dentista responsável técnica da Brito Odontologia",
          sizes: "(min-width: 960px) 44vw, 88vw",
          priority: true,
          max: 1280,
          className: "hero-cutout",
        })}<p class="hero-tag"><strong>${esc(DOCTOR.name)}</strong><span>${esc(DOCTOR.cro)}, responsável técnica</span></p></div>`
      : `<div class="hero-visual hero-visual--photo">${mandala({ draw: true, className: "hero-mandala" })}${picture(o.visual.image, {
          alt: o.visual.alt,
          sizes: "(min-width: 960px) 42vw, 88vw",
          priority: true,
          max: 1280,
          className: "hero-photo",
        })}</div>`;
  return html`<section class="hero${o.tone === "enamel" ? " hero--enamel" : ""}">
  <div class="wrap hero-grid">
    <div class="hero-copy">
      ${o.crumbs ? breadcrumbs(o.crumbs) : ""}
      <h1 class="h-split">${splitWords(o.title)}</h1>
      <p class="hero-lead">${o.lead}</p>
      <div class="hero-actions">${o.actions}</div>
      ${o.facts ? `<ul class="hero-facts">${o.facts.map((f) => `<li>${icon(f.icon)}<span>${f.text}</span></li>`).join("")}</ul>` : ""}
      ${o.note ? `<p class="hero-note">${icon("shield")}<span>${esc(BRAND.noInsurance)}</span></p>` : ""}
    </div>
    ${visual}
  </div>
</section>`;
}

export function pageHero(title: string, lead: string, crumbs?: Crumb[]): string {
  return html`<section class="page-hero">
  ${mandala({ draw: true, className: "page-hero-mandala" })}
  <div class="wrap-narrow page-hero-inner">
    ${crumbs ? breadcrumbs(crumbs) : ""}
    <h1 class="h-split">${splitWords(title)}</h1>
    ${lead ? `<p class="lead">${lead}</p>` : ""}
  </div>
</section>`;
}

/* ---------------- Section head ---------------- */
export function head(title: string, sub?: string, o: { center?: boolean; level?: 2 | 3; id?: string } = {}): string {
  const h = o.level ?? 2;
  return `<header class="section-head${o.center ? " section-head--center" : ""}" data-reveal><hr class="gold-rule"><h${h}${o.id ? ` id="${o.id}"` : ""}>${esc(title)}</h${h}>${sub ? `<p>${sub}</p>` : ""}</header>`;
}

/* ---------------- Units ---------------- */
export function unitCards(o: { hrefs: Record<UnitId, string>; title?: string; sub?: string; id?: string; external?: boolean } ): string {
  const cards = UNIT_LIST.map(
    (u, i) => html`<article class="unit-card" data-reveal style="--d:${i * 120}ms">
    <a class="unit-media" href="${o.hrefs[u.id]}" tabindex="-1" aria-hidden="true">${picture(u.image, { alt: "", decorative: true, sizes: "(min-width: 900px) 50vw, 100vw", max: 1280 })}</a>
    <div class="unit-body">
      <h3 class="unit-city"><a href="${o.hrefs[u.id]}">${esc(u.city)}</a></h3>
      <ul class="unit-meta">
        <li>${icon("pin")}<span>${esc(u.addressLine)}</span></li>
        <li>${icon("clock")}<span>${u.hours.map((h) => esc(h.label)).join("<br>")}</span></li>
        <li>${icon("phone")}<a href="${u.phoneHref}">${esc(u.phone)}</a></li>
      </ul>
      <div class="unit-actions">
        ${btn("Conhecer a unidade", o.hrefs[u.id], "primary", { icon: "arrow" })}
        ${waBtn(u, "WhatsApp", "ghost")}
      </div>
    </div>
  </article>`,
  ).join("");
  return html`<section class="section" id="${o.id ?? "unidades"}">
  <div class="wrap">
    ${head(o.title ?? "Nossas unidades", o.sub ?? "Estamos em duas cidades do Sul de Minas para atender você mais perto de casa.")}
    <div class="units">${cards}</div>
  </div>
</section>`;
}

/* ---------------- Pillars ---------------- */
export function pillars(items: readonly { title: string; text: string; icon: string }[], o: { title?: string; quote?: string; tone?: string } = {}): string {
  return html`<section class="section ${o.tone ?? ""}">
  <div class="wrap pillars-grid">
    <div class="pillars-intro" data-reveal>
      <hr class="gold-rule">
      <h2>${esc(o.title ?? "Por que nos escolher?")}</h2>
      ${o.quote ? `<p class="pull">${esc(o.quote)}</p>` : ""}
    </div>
    <ul class="pillars">
      ${items.map((p, i) => `<li class="pillar" data-reveal style="--d:${i * 110}ms"><span class="pillar-ic">${icon(p.icon)}</span><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></li>`).join("")}
    </ul>
  </div>
</section>`;
}

/* ---------------- Doctor ---------------- */
export function doctorBand(o: { ctaHref?: string; unit?: Unit } = {}): string {
  return html`<section class="section section--cacao doctor" aria-labelledby="dra-suzi">
  ${mandala({ className: "doctor-mandala" })}
  <div class="wrap doctor-grid">
    <div class="doctor-photo" data-reveal="mask">${picture("dra-suzi-brito-clinica", { alt: "Dra. Suzi Brito na recepção da clínica, em frente ao logotipo da Brito Odontologia", sizes: "(min-width: 900px) 40vw, 90vw", max: 1280 })}</div>
    <div class="doctor-copy" data-reveal>
      <hr class="gold-rule">
      <h2 id="dra-suzi">Dra. Suzi Brito</h2>
      <p class="doctor-role">${esc(DOCTOR.cro)}, responsável técnica</p>
      <p>${esc(DOCTOR.bio)}</p>
      <dl class="doctor-facts">
        <div><dt>Registro</dt><dd>${esc(DOCTOR.cro)}</dd></div>
        <div><dt>Experiência</dt><dd><span data-count="20">20</span>+ anos</dd></div>
        <div><dt>Cuidado</dt><dd>Atendimento humanizado</dd></div>
      </dl>
      ${btn("Agendar consulta com a Dra. Suzi", o.ctaHref ?? "#contato", "gold", { icon: "calendar" })}
    </div>
  </div>
</section>`;
}

/* ---------------- Testimonials carousel ---------------- */
export function testimonials(items: Testimonial[], o: { title?: string; sub?: string; cta?: boolean } = {}): string {
  const cards = items
    .map(
      (t) => html`<figure class="tcard">
      <div class="tcard-media">${picture(t.image, { alt: `${t.name}, paciente da Brito Odontologia`, sizes: "(min-width: 900px) 360px, 80vw", max: 960 })}</div>
      <blockquote><p>${esc(t.quote)}</p></blockquote>
      <figcaption><strong>${esc(t.name)}</strong><span>${esc(t.detail)}</span></figcaption>
    </figure>`,
    )
    .join("");
  return html`<section class="section section--enamel" aria-labelledby="depoimentos">
  <div class="wrap">
    <div class="carousel-head">
      ${head(o.title ?? "Eles recuperaram a autoestima e a liberdade", o.sub ?? "Veja como nossos pacientes transformaram suas vidas com tratamentos personalizados na Brito Odontologia.", { id: "depoimentos" })}
      <div class="carousel-nav" data-reveal><button type="button" class="round-btn" data-prev aria-label="Depoimento anterior">${icon("left")}</button><button type="button" class="round-btn" data-next aria-label="Próximo depoimento">${icon("right")}</button></div>
    </div>
  </div>
  <div class="carousel" data-carousel>
    <div class="carousel-track" tabindex="0" role="region" aria-label="Depoimentos de pacientes (role para o lado)">${cards}</div>
  </div>
  ${o.cta === false ? "" : `<div class="wrap carousel-cta" data-reveal><p><strong>Você também pode transformar seu sorriso.</strong> Agende uma consulta e descubra como podemos ajudar você a recuperar a autoestima e a confiança.</p>${btn("Agendar sua consulta", "#contato", "primary", { icon: "calendar" })}</div>`}
</section>`;
}

/* ---------------- Reviews ---------------- */
export function reviews(items: Review[], unit?: Unit): string {
  const stars = `<span class="stars" aria-hidden="true">${icon("star").repeat(5)}</span>`;
  return html`<section class="section" aria-labelledby="avaliacoes">
  <div class="wrap">
    <div class="reviews-head" data-reveal>
      <div><hr class="gold-rule"><h2 id="avaliacoes">Avaliações dos pacientes</h2></div>
      <div class="rating" aria-label="Nota 5,0 de 5">
        <span class="rating-num">5,0</span>${stars}
        <span class="rating-note">Mais de 50 avaliações${unit ? ` da unidade de ${esc(unit.city)}` : " em cada unidade"}</span>
      </div>
    </div>
    <ul class="reviews">
      ${items
        .map(
          (r, i) => `<li class="review" data-reveal style="--d:${i * 110}ms"><div class="review-top">${picture(r.image, { alt: "", decorative: true, sizes: "56px", max: 360, className: "review-avatar" })}<div><strong>${esc(r.name)}</strong><span>${esc(r.topic)}</span></div>${stars}</div><p>${esc(r.text)}</p></li>`,
        )
        .join("")}
    </ul>
  </div>
</section>`;
}

/* ---------------- FAQ ---------------- */
export function faq(items: Faq[], o: { title: string; sub?: string; tone?: string }): string {
  return html`<section class="section ${o.tone ?? ""}" aria-labelledby="duvidas">
  <div class="wrap faq-grid">
    <div class="faq-intro" data-reveal><hr class="gold-rule"><h2 id="duvidas">${esc(o.title)}</h2>${o.sub ? `<p class="lead">${esc(o.sub)}</p>` : ""}<p class="faq-help">Não encontrou sua dúvida? ${btn("Pergunte pelo WhatsApp", "#contato", "link", { attrs: { "data-open-units": "" } })}</p></div>
    <div class="faq">
      ${items
        .map(
          (f, i) => `<details class="faq-item" data-reveal style="--d:${i * 60}ms"${i === 0 ? " open" : ""}><summary><span class="faq-q">${esc(f.q)}</span><span class="faq-ic">${icon("plus")}</span></summary><div class="faq-a"><p>${esc(f.a)}</p></div></details>`,
        )
        .join("")}
    </div>
  </div>
</section>`;
}

/* ---------------- Contact / form ---------------- */
export interface ContactOpts {
  services: string[];
  unit?: UnitId;
  title?: string;
  text?: string;
  pillars?: readonly { title: string; text: string; icon: string }[];
}
export function contact(o: ContactOpts): string {
  const radios = UNIT_LIST.map(
    (u) => `<label class="choice"><input type="radio" name="unidade" value="${u.id}" required${o.unit === u.id ? " checked" : ""}><span>${esc(u.city)}</span></label>`,
  ).join("");
  return html`<section class="section section--enamel contact" id="contato" aria-labelledby="contato-titulo">
  <div class="wrap contact-grid">
    <div class="contact-intro" data-reveal>
      <hr class="gold-rule">
      <h2 id="contato-titulo">${esc(o.title ?? "Agende uma consulta")}</h2>
      <p class="lead">${esc(o.text ?? "Dê o primeiro passo para recuperar seu sorriso e sua autoestima. Preencha o formulário e nossa equipe entra em contato.")}</p>
      ${o.pillars ? `<ul class="mini-pillars">${o.pillars.map((p) => `<li>${icon(p.icon)}<div><strong>${esc(p.title)}</strong><span>${esc(p.text)}</span></div></li>`).join("")}</ul>` : ""}
      <div class="direct">
        ${UNIT_LIST.map((u) => `<div class="direct-unit"><strong>${esc(u.city)}</strong><a href="${u.phoneHref}">${icon("phone")}${esc(u.phone)}</a><a href="${esc(waLink(u))}" target="_blank" rel="noopener" data-track="whatsapp_${u.id}">${icon("whatsapp")}WhatsApp</a></div>`).join("")}
      </div>
      <p class="note">${icon("shield")}<span><strong>Nota:</strong> ${esc(BRAND.noInsurance)}</span></p>
    </div>
    <form class="form" action="/api/lead" method="post" data-lead-form novalidate data-reveal data-wa-varginha="${UNITS.varginha.whatsapp}" data-wa-pocos="${UNITS.pocos.whatsapp}">
      <h3>Formulário de contato</h3>
      <div class="field"><label for="f-nome">Nome completo</label><input id="f-nome" name="nome" autocomplete="name" required minlength="3" placeholder="Seu nome completo"><p class="field-err" id="e-nome"></p></div>
      <div class="field-row">
        <div class="field"><label for="f-tel">Telefone / WhatsApp</label><input id="f-tel" name="telefone" type="tel" inputmode="tel" autocomplete="tel" required placeholder="(35) 99999-9999" data-mask="phone"><p class="field-err" id="e-telefone"></p></div>
        <div class="field"><label for="f-email">E-mail <span class="opt">(opcional)</span></label><input id="f-email" name="email" type="email" autocomplete="email" placeholder="voce@email.com"><p class="field-err" id="e-email"></p></div>
      </div>
      <fieldset class="field"><legend>Unidade de preferência</legend><div class="choices">${radios}</div><p class="field-err" id="e-unidade"></p></fieldset>
      <div class="field"><label for="f-servico">Serviço de interesse</label><div class="select"><select id="f-servico" name="servico" required><option value="" disabled selected>Selecione um serviço</option>${o.services.map((s) => `<option>${esc(s)}</option>`).join("")}</select>${icon("chevron")}</div><p class="field-err" id="e-servico"></p></div>
      <div class="field"><label for="f-msg">Mensagem <span class="opt">(opcional)</span></label><textarea id="f-msg" name="mensagem" rows="3" placeholder="Conte sua necessidade ou dúvida"></textarea></div>
      <div class="hp" aria-hidden="true"><label>Não preencha<input name="website" tabindex="-1" autocomplete="off"></label></div>
      <button class="btn btn--primary btn--lg btn--block" type="submit">${icon("whatsapp")}<span>Solicitar agendamento</span></button>
      <p class="form-legal">Ao enviar, você concorda com nossa <a href="/politicas-de-privacidade/">Política de Privacidade</a>. Abriremos uma conversa no WhatsApp da unidade escolhida.</p>
      <p class="form-status" role="status" aria-live="polite"></p>
    </form>
  </div>
</section>`;
}

/* ---------------- Unit info + map ---------------- */
export function unitInfo(unit: Unit, o: { title?: string } = {}): string {
  return html`<section class="section unit-info" aria-labelledby="unidade-${unit.id}">
  <div class="wrap unit-info-grid">
    <div class="unit-info-copy" data-reveal>
      <hr class="gold-rule">
      <h2 id="unidade-${unit.id}">${esc(o.title ?? `Nossa unidade em ${unit.city}`)}</h2>
      <p>A ${esc(unit.name)} é um centro de excelência em tratamentos odontológicos, com ambiente acolhedor e moderno. Sob a liderança da Dra. Suzi Brito, nossa equipe se dedica a proporcionar sorrisos saudáveis e bonitos com atendimento personalizado.</p>
      <p>Usamos tecnologia de ponta e seguimos rigorosos protocolos de biossegurança para garantir tratamentos eficazes e seguros. A clínica foi pensada para o seu conforto, com instalações modernas e equipe atenciosa.</p>
      <dl class="info-list">
        <div>${icon("pin")}<dt>Endereço</dt><dd><a href="${unit.mapsUrl}" target="_blank" rel="noopener">${esc(unit.addressLine)}</a></dd></div>
        <div>${icon("phone")}<dt>Telefone</dt><dd><a href="${unit.phoneHref}">${esc(unit.phone)}</a></dd></div>
        <div>${icon("mail")}<dt>E-mail</dt><dd><a href="mailto:${BRAND.email}">${BRAND.email}</a></dd></div>
        <div>${icon("clock")}<dt>Horário</dt><dd>${unit.hours.map((h) => esc(h.label)).join("<br>")}</dd></div>
      </dl>
      <div class="unit-actions">${btn("Como chegar", unit.mapsUrl, "ghost", { icon: "route", external: true })}${waBtn(unit, "Falar no WhatsApp")}</div>
    </div>
    <div class="map" data-map="${esc(unit.mapsEmbed)}" data-reveal="mask">
      ${mandala({ className: "map-mandala" })}
      <button type="button" class="map-load">${icon("pin")}<span>Ver mapa interativo</span><small>${esc(unit.street)}, ${esc(unit.city)}</small></button>
    </div>
  </div>
</section>`;
}

/* ---------------- Specialties grid ---------------- */
export function specialties(items: Specialty[], o: { title: string; sub?: string; id?: string; tone?: string }): string {
  return html`<section class="section ${o.tone ?? ""}" id="${o.id ?? "outros"}">
  <div class="wrap">
    ${head(o.title, o.sub)}
    <ul class="spec-grid">
      ${items
        .map(
          (s, i) => `<li class="spec" data-reveal style="--d:${(i % 3) * 90}ms">${picture(s.image, { alt: `${s.name} na Brito Odontologia`, sizes: "(min-width: 1000px) 380px, (min-width: 640px) 45vw, 92vw", max: 960 })}<div class="spec-body"><h3>${esc(s.name)}</h3><p>${esc(s.text)}</p></div></li>`,
        )
        .join("")}
    </ul>
  </div>
</section>`;
}

/* ---------------- Gallery mosaic ---------------- */
export function mosaic(items: { image: string; alt: string }[], cls = ""): string {
  return `<div class="mosaic ${cls}">${items
    .map((m, i) => `<div class="mosaic-item" data-reveal="mask" style="--d:${i * 90}ms">${picture(m.image, { alt: m.alt, sizes: "(min-width: 900px) 30vw, 50vw", max: 1280 })}</div>`)
    .join("")}</div>`;
}

/* ---------------- Smile gallery (horizontal) ---------------- */
export function smileStrip(items: { image: string; alt: string }[], o: { title: string; sub?: string; cta?: string }): string {
  return html`<section class="section section--enamel" aria-label="${esc(o.title)}">
  <div class="wrap">${head(o.title, o.sub)}</div>
  <div class="carousel" data-carousel>
    <div class="carousel-track strip" tabindex="0" role="region" aria-label="${esc(o.title)}">
      ${items.map((m) => `<figure class="strip-item">${picture(m.image, { alt: m.alt, sizes: "(min-width: 900px) 320px, 70vw", max: 960 })}</figure>`).join("")}
    </div>
  </div>
  <div class="wrap carousel-cta" data-reveal>
    <div class="carousel-nav"><button type="button" class="round-btn" data-prev aria-label="Anterior">${icon("left")}</button><button type="button" class="round-btn" data-next aria-label="Próximo">${icon("right")}</button></div>
    ${o.cta ?? btn("Entre em contato", "#contato", "primary", { icon: "calendar" })}
  </div>
</section>`;
}

/* ---------------- Facts box (AEO/GEO friendly) ---------------- */
export function facts(rows: [string, string][], title = "Resumo rápido"): string {
  return `<aside class="facts" aria-label="${esc(title)}" data-reveal><h2 class="facts-title">${esc(title)}</h2><dl>${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${v}</dd></div>`).join("")}</dl></aside>`;
}

export function unitFacts(u: Unit): [string, string][] {
  return [
    ["Endereço", esc(u.addressLine)],
    ["Telefone", `<a href="${u.phoneHref}">${esc(u.phone)}</a>`],
    ["Horário", u.hours.map((h) => esc(h.label)).join("; ")],
    ["Responsável técnica", `${esc(DOCTOR.name)} (${esc(DOCTOR.cro)})`],
    ["Convênios", "Não atende convênios"],
  ];
}

export { UNITS };
