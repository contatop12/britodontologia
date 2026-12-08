import { html, esc } from "./html.ts";
import { picture, preloadImage, meta } from "./images.ts";
import { SPRITE, icon } from "./icons.ts";
import { mandala } from "./mandala.ts";
import { BRAND, DOCTOR, UNITS, UNIT_LIST, waLink } from "../data/business.ts";
import { organization, person, dentist, website, breadcrumbList, orgId, unitId } from "./schema.ts";
import type { SiteDef, PageDef, NavItem } from "./site.ts";

export interface RenderAssets {
  css: string;
  js: string;
  buildDate: string;
}

function navLink(href: string, current: string): string {
  return href === current ? ' aria-current="page"' : "";
}

function desktopNav(items: NavItem[], current: string): string {
  return items
    .map((it, i) => {
      if (!it.groups) return `<li><a class="nav-link" href="${esc(it.href)}"${navLink(it.href, current)}${it.external ? ' target="_blank" rel="noopener"' : ""}>${esc(it.label)}</a></li>`;
      const active = it.groups.some((g) => g.links.some((l) => l.href === current));
      return `<li class="has-sub"><button type="button" class="nav-link nav-trigger${active ? " is-active" : ""}" aria-expanded="false" aria-controls="sub-${i}">${esc(it.label)}${icon("chevron", "ic ic-chev")}</button><div class="sub" id="sub-${i}"><div class="sub-inner">${it.groups
        .map(
          (g) =>
            `<div class="sub-group">${g.title ? `<p class="sub-title">${esc(g.title)}</p>` : ""}<ul>${g.links
              .map((l) => `<li><a href="${esc(l.href)}"${navLink(l.href, current)}${l.external ? ' target="_blank" rel="noopener"' : ""}><span>${esc(l.label)}</span>${l.note ? `<small>${esc(l.note)}</small>` : ""}</a></li>`)
              .join("")}</ul></div>`,
        )
        .join("")}</div></div></li>`;
    })
    .join("");
}

function drawerNav(items: NavItem[], current: string): string {
  return items
    .map((it) => {
      if (!it.groups) return `<li><a href="${esc(it.href)}"${navLink(it.href, current)}${it.external ? ' target="_blank" rel="noopener"' : ""}>${esc(it.label)}</a></li>`;
      return `<li><details><summary>${esc(it.label)}${icon("chevron", "ic ic-chev")}</summary>${it.groups
        .map((g) => `${g.title ? `<p class="sub-title">${esc(g.title)}</p>` : ""}<ul>${g.links.map((l) => `<li><a href="${esc(l.href)}"${navLink(l.href, current)}${l.external ? ' target="_blank" rel="noopener"' : ""}>${esc(l.label)}</a></li>`).join("")}</ul>`)
        .join("")}</details></li>`;
    })
    .join("");
}

function header(site: SiteDef, page: PageDef, ctaHref: string): string {
  const logoOpts = { alt: "Brito Odontologia", sizes: "(min-width: 1060px) 232px, 223px", max: 960 };
  const logo = picture("brito-odontologia-logo-horizontal", { ...logoOpts, priority: true, className: "brand-logo" });
  const drawerLogo = picture("brito-odontologia-logo-horizontal", { ...logoOpts, className: "drawer-logo" });
  return html`<header class="site-header" data-header>
  <div class="wrap header-inner">
    <a class="brand" href="/" aria-label="${esc(site.name)}, página inicial">${logo}${site.id === "invisalign" ? '<span class="brand-sub">Invisalign</span>' : ""}</a>
    <nav class="nav" aria-label="Principal"><ul class="nav-list">${desktopNav(site.nav, page.path)}</ul></nav>
    <div class="header-actions">
      <a class="btn btn--primary btn--sm header-cta" href="${ctaHref}">${icon("calendar")}<span>${esc(site.cta.label)}</span></a>
      <button type="button" class="menu-toggle" aria-expanded="false" aria-controls="drawer" data-menu>${icon("menu")}<span class="sr-only">Abrir menu</span></button>
    </div>
  </div>
</header>
<div class="drawer" id="drawer" data-drawer hidden>
  <div class="drawer-panel" role="dialog" aria-modal="true" aria-label="Menu">
    <div class="drawer-top"><a class="drawer-brand" href="/" aria-label="${esc(site.name)}, página inicial">${drawerLogo}</a><button type="button" class="round-btn" data-menu-close aria-label="Fechar menu">${icon("x")}</button></div>
    <ul class="drawer-nav">${drawerNav(site.nav, page.path)}</ul>
    <div class="drawer-units">${UNIT_LIST.map((u) => `<a class="drawer-unit" href="${esc(waLink(u, site.waText?.(u)))}" target="_blank" rel="noopener" data-track="whatsapp_${u.id}">${icon("whatsapp")}<span><strong>${esc(u.city)}</strong><small>${esc(u.phone)}</small></span></a>`).join("")}</div>
  </div>
</div>`;
}

function footer(site: SiteDef): string {
  const year = new Date().getFullYear();
  return html`<footer class="site-footer">
  ${mandala({ className: "footer-mandala" })}
  <div class="wrap footer-top">
    <div class="footer-brand">
      ${picture("brito-odontologia-logo-claro", { alt: "Brito Odontologia", sizes: "(min-width: 1060px) 230px, 200px", max: 640, className: "footer-logo" })}
      <p>Há mais de 20 anos cuidando de sorrisos no Sul de Minas, em Varginha e Poços de Caldas.</p>
      <ul class="socials">
        <li><a href="${UNITS.varginha.instagram}" target="_blank" rel="noopener" aria-label="Instagram da unidade Varginha">${icon("instagram")}<span>Varginha</span></a></li>
        <li><a href="${UNITS.pocos.instagram}" target="_blank" rel="noopener" aria-label="Instagram da unidade Poços de Caldas">${icon("instagram")}<span>Poços</span></a></li>
        <li><a href="${BRAND.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${icon("facebook")}</a></li>
        <li><a href="${BRAND.youtube}" target="_blank" rel="noopener" aria-label="YouTube">${icon("youtube")}</a></li>
      </ul>
    </div>
    ${UNIT_LIST.map(
      (u) => `<div class="footer-col"><h2 class="footer-h">${esc(u.city)}</h2><address><a href="${u.mapsUrl}" target="_blank" rel="noopener">${esc(u.addressLine)}</a></address><p><a href="${u.phoneHref}">${icon("phone")}${esc(u.phone)}</a><br><a href="${esc(waLink(u, site.waText?.(u)))}" target="_blank" rel="noopener" data-track="whatsapp_${u.id}">${icon("whatsapp")}WhatsApp</a></p><p class="footer-hours">${u.hours.map((h) => esc(h.label)).join("<br>")}</p></div>`,
    ).join("")}
    ${site.footerGroups
      .map(
        (g) => `<div class="footer-col"><h2 class="footer-h">${esc(g.title)}</h2><ul class="footer-links">${g.links.map((l) => `<li><a href="${esc(l.href)}"${l.external ? ' target="_blank" rel="noopener"' : ""}>${esc(l.label)}</a></li>`).join("")}</ul></div>`,
      )
      .join("")}
  </div>
  <div class="wrap footer-bottom">
    <p>Brito Odontologia Poços de Caldas, CNPJ ${BRAND.cnpj}. Responsável técnica: ${esc(DOCTOR.name)}, ${esc(DOCTOR.registry)}.</p>
    <p>© ${year} Brito Odontologia. Todos os direitos reservados. <a href="/politicas-de-privacidade/">Política de Privacidade</a> <a href="/termos-de-uso/">Termos de Uso</a></p>
    <p class="credit"><a href="https://p12digital.com.br/" target="_blank" rel="noopener">Desenvolvido por P12 Digital</a></p>
  </div>
</footer>`;
}

function unitDialog(site: SiteDef): string {
  return html`<dialog class="units-dialog" id="units-dialog" aria-labelledby="ud-title">
  <div class="ud-inner">
    <form method="dialog" class="ud-close"><button class="round-btn" aria-label="Fechar">${icon("x")}</button></form>
    <h2 id="ud-title">Qual unidade fica melhor para você?</h2>
    <p>Você será atendido pelo WhatsApp da unidade escolhida.</p>
    <div class="ud-options">${UNIT_LIST.map(
      (u) => `<a class="ud-opt" href="${esc(waLink(u, site.waText?.(u)))}" target="_blank" rel="noopener" data-track="whatsapp_${u.id}">${picture(u.image, { alt: "", decorative: true, sizes: "120px", max: 360 })}<span><strong>${esc(u.city)}</strong><small>${esc(u.street)}, ${esc(u.district)}</small><small>${esc(u.phone)}</small></span>${icon("whatsapp", "ic ud-wa")}</a>`,
    ).join("")}</div>
  </div>
</dialog>`;
}

export function renderPage(site: SiteDef, page: PageDef, a: RenderAssets): string {
  const body = page.body();
  const hasContact = body.includes('id="contato"');
  const ctaHref = hasContact ? "#contato" : site.cta.href;
  const url = page.path === "/404" ? `${site.origin}/` : `${site.origin}${page.path}`;
  const ogName = page.ogImage ?? site.ogImage;
  meta(ogName);
  const ogUrl = `${site.origin}/og/${ogName}.jpg`;
  const unit = page.unit ? UNITS[page.unit] : undefined;

  const crumbs = page.crumbs ?? [{ name: "Início", path: "/" }, ...(page.path !== "/" ? [{ name: page.name, path: page.path }] : [])];
  const graph: Record<string, unknown>[] = [
    website(site.origin, site.name),
    organization(),
    person(),
    ...UNIT_LIST.map(dentist),
    {
      "@type": page.pageType ?? "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: page.title,
      description: page.description,
      inLanguage: "pt-BR",
      isPartOf: { "@id": `${site.origin}/#website` },
      about: unit ? { "@id": unitId(unit) } : { "@id": orgId() },
      primaryImageOfPage: { "@type": "ImageObject", url: ogUrl, width: 1200, height: 630 },
      dateModified: a.buildDate,
      ...(crumbs.length > 1 ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
      speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".hero-lead", ".lead", ".facts"] },
    },
    ...(crumbs.length > 1 ? [breadcrumbList(site.origin, crumbs)] : []),
    ...(page.schema ? page.schema() : []),
  ];
  const geo = unit
    ? `<meta name="geo.region" content="BR-MG"><meta name="geo.placename" content="${esc(unit.city)}"><meta name="geo.position" content="${unit.geo.lat};${unit.geo.lng}"><meta name="ICBM" content="${unit.geo.lat}, ${unit.geo.lng}">`
    : `<meta name="geo.region" content="BR-MG"><meta name="geo.placename" content="Varginha, Poços de Caldas">`;
  const speculation = JSON.stringify({ prerender: [{ where: { and: [{ href_matches: "/*" }, { not: { href_matches: "/api/*" } }, { not: { selector_matches: "[target=_blank]" } }] }, eagerness: "moderate" }] });

  return `<!doctype html>
<html lang="pt-BR" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
${page.path === "/404" ? "" : `<link rel="canonical" href="${url}">`}
<meta name="robots" content="${page.noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"}">
<meta name="theme-color" content="${site.themeColor}">
<meta name="author" content="Brito Odontologia">
${geo}
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${ogUrl}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(page.title)}">
<meta name="twitter:description" content="${esc(page.description)}">
<meta name="twitter:image" content="${ogUrl}">
${(site.fonts ?? ["marcellus-latin-400-normal.woff2", "montserrat-latin-wght-normal.woff2"]).map((f) => `<link rel="preload" href="/fonts/${f}" as="font" type="font/woff2" crossorigin>`).join("\n")}
${page.lcp ? preloadImage(page.lcp.image, page.lcp.sizes, page.lcp.max) : ""}
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="sitemap" type="application/xml" href="/sitemap.xml">
<link rel="alternate" type="text/markdown" href="/llms.txt" title="Resumo para assistentes de IA">
${site.gtm ? '<link rel="dns-prefetch" href="https://www.googletagmanager.com">' : ""}
<style>${a.css}</style>
<script>document.documentElement.className="js";setTimeout(function(){var d=document.documentElement;if(!d.classList.contains("is-ready"))d.classList.remove("js")},3500)</script>
<script type="module" src="${a.js}"></script>
<script type="speculationrules">${speculation}</script>
<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c")}</script>
</head>
<body${site.gtm ? ` data-gtm="${site.gtm}"` : ""}${unit ? ` data-unit="${unit.id}"` : ""}>
<a class="skip" href="#conteudo">Pular para o conteúdo</a>
<div class="scroll-progress" aria-hidden="true"></div>
${SPRITE}
${header(site, page, ctaHref)}
<main id="conteudo">
${body}
</main>
${footer(site)}
<button type="button" class="wa-fab" data-open-units${unit ? ` data-unit-wa="${esc(waLink(unit, site.waText?.(unit)))}"` : ""} aria-label="Falar no WhatsApp">${icon("whatsapp")}<span class="wa-fab-label">Agendar pelo WhatsApp</span></button>
${unitDialog(site)}
<div class="consent" data-consent hidden role="region" aria-label="Aviso de cookies">
  <p>Usamos cookies para melhorar sua experiência e medir o desempenho do site. <a href="/politicas-de-privacidade/">Política de Privacidade</a>.</p>
  <div class="consent-btns"><button type="button" class="consent-no" data-consent-no>Não quero</button><button type="button" class="btn btn--sm" data-consent-yes>Entendi</button></div>
</div>
</body>
</html>`;
}
