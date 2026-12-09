/**
 * Brito Odontologia: client runtime (progressive enhancement).
 * Every feature is optional: the pages work without JavaScript.
 */

import { telefoneBrasileiro } from "../worker/antispam.ts";

type DL = Record<string, unknown>;
declare global {
  interface Window {
    dataLayer?: DL[];
  }
}

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(sel));
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const CONSENT_KEY = "brito-consent";

/** Escolha guardada ("yes" | "no"); vale 12 meses (localStorage, com cookie próprio como reserva). */
function readChoice(): "yes" | "no" | null {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(CONSENT_KEY);
  } catch {
    /* storage blocked */
  }
  raw ??= document.cookie.split("; ").find((c) => c.startsWith(`${CONSENT_KEY}=`))?.slice(CONSENT_KEY.length + 1) ?? null;
  const [v, until] = (raw ?? "").split("|");
  return (v === "yes" || v === "no") && Number(until) > Date.now() ? v : null;
}

function track(event: string, data: DL = {}): void {
  if (readChoice() === "no") return;
  (window.dataLayer ||= []).push({ event, ...data });
}

/* ---------------- Header ---------------- */
function initHeader(): void {
  const header = $("[data-header]");
  if (!header) return;
  let last = 0;
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 16);
    header.classList.toggle("is-hidden", y > 480 && y > last + 4);
    if (y < last - 4 || y < 480) header.classList.remove("is-hidden");
    last = y;
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Desktop dropdowns (click/keyboard); hover handled in CSS.
  const triggers = $$<HTMLButtonElement>(".nav-trigger");
  const closeAll = (except?: HTMLButtonElement) => triggers.forEach((t) => t !== except && t.setAttribute("aria-expanded", "false"));
  triggers.forEach((t) =>
    t.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = t.getAttribute("aria-expanded") === "true";
      closeAll(t);
      t.setAttribute("aria-expanded", String(!open));
    }),
  );
  document.addEventListener("click", () => closeAll());
  document.addEventListener("keydown", (e) => e.key === "Escape" && closeAll());
}

/* ---------------- Mobile drawer ---------------- */
function initDrawer(): void {
  const drawer = $("[data-drawer]");
  const toggle = $<HTMLButtonElement>("[data-menu]");
  if (!drawer || !toggle) return;
  const open = () => {
    drawer.hidden = false;
    requestAnimationFrame(() => drawer.classList.add("is-open"));
    toggle.setAttribute("aria-expanded", "true");
    document.documentElement.classList.add("lock");
    $<HTMLButtonElement>("[data-menu-close]", drawer)?.focus();
  };
  const close = () => {
    drawer.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    document.documentElement.classList.remove("lock");
    setTimeout(() => (drawer.hidden = true), reduced ? 0 : 320);
    toggle.focus();
  };
  toggle.addEventListener("click", open);
  $("[data-menu-close]", drawer)?.addEventListener("click", close);
  drawer.addEventListener("click", (e) => {
    if (e.target === drawer || (e.target as HTMLElement).closest("a")) close();
  });
  document.addEventListener("keydown", (e) => e.key === "Escape" && !drawer.hidden && close());
}

/* ---------------- Reveal on scroll ---------------- */
function initReveal(): void {
  const els = $$("[data-reveal]");
  if (reduced || !("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("is-in");
          io.unobserve(en.target);
        }
      }),
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
  );
  els.forEach((el) => io.observe(el));
}

/* ---------------- Counters ---------------- */
function initCounters(): void {
  const els = $$("[data-count]");
  if (reduced || !els.length) return;
  const io = new IntersectionObserver((entries) =>
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      io.unobserve(en.target);
      const el = en.target as HTMLElement;
      const to = Number(el.dataset.count);
      const t0 = performance.now();
      const step = (t: number) => {
        const p = Math.min(1, (t - t0) / 1400);
        el.textContent = String(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }),
  );
  els.forEach((el) => io.observe(el));
}

/* ---------------- On-demand feature modules (e.g. the Invisalign 3D stage) ---------------- */
function initModules(): void {
  const els = $$("[data-module]");
  // Reduced motion is handled inside each module (the 3D stage switches to still poses).
  if (!els.length || !("WebGL2RenderingContext" in window)) return;
  const start = () => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          io.unobserve(e.target);
          const el = e.target as HTMLElement;
          import(el.dataset.module ?? "")
            .then((m: { mount: (el: HTMLElement) => Promise<void> }) => m.mount(el))
            .catch((err) => console.warn("module", err));
        }
      },
      { rootMargin: "400px 0px" },
    );
    els.forEach((el) => io.observe(el));
  };
  // Never compete with the first paint: start after load (or 2.5 s at most).
  let started = false;
  const go = () => {
    if (started) return;
    started = true;
    start();
  };
  if (document.readyState === "complete") setTimeout(go, 0);
  else {
    window.addEventListener("load", () => setTimeout(go, 0), { once: true });
    setTimeout(go, 2500);
  }
}

/* ---------------- Reading progress (fallback where CSS scroll timelines are missing) ---------------- */
function initScrollProgress(): void {
  const bar = $(".scroll-progress");
  if (!bar || CSS.supports("animation-timeline: scroll()")) return;
  const root = document.documentElement;
  let ticking = false;
  const update = () => {
    ticking = false;
    const max = root.scrollHeight - window.innerHeight;
    bar.style.setProperty("--scroll", max > 0 ? Math.min(1, window.scrollY / max).toFixed(4) : "0");
  };
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };
  update();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
}

/* ---------------- Scroll-linked effects (mandala rotation, process line) ---------------- */
function initScrollFx(): void {
  if (reduced) return;
  const rots = $$<SVGGElement>(".mandala .m-rot");
  const procs = $$("[data-process]");
  if (!rots.length && !procs.length) return;
  let ticking = false;
  const update = () => {
    ticking = false;
    const vh = window.innerHeight;
    for (const g of rots) {
      const r = (g.ownerSVGElement as SVGSVGElement).getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) continue;
      const centre = r.top + r.height / 2 - vh / 2;
      g.style.transform = `rotate(${(-centre * 0.06).toFixed(2)}deg)`;
    }
    for (const p of procs) {
      const r = p.getBoundingClientRect();
      const prog = Math.min(1, Math.max(0, (vh * 0.62 - r.top) / r.height));
      p.style.setProperty("--p", prog.toFixed(3));
    }
  };
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };
  update();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
}

/* ---------------- Carousels ---------------- */
function initCarousels(): void {
  $$("[data-carousel]").forEach((c) => {
    const track = $(".carousel-track", c)!;
    const section = c.closest("section") ?? document;
    const prev = $<HTMLButtonElement>("[data-prev]", section);
    const next = $<HTMLButtonElement>("[data-next]", section);
    const amount = () => Math.max(260, track.clientWidth * 0.8);
    prev?.addEventListener("click", () => track.scrollBy({ left: -amount(), behavior: reduced ? "auto" : "smooth" }));
    next?.addEventListener("click", () => track.scrollBy({ left: amount(), behavior: reduced ? "auto" : "smooth" }));
    const sync = () => {
      const max = track.scrollWidth - track.clientWidth - 4;
      if (prev) prev.disabled = track.scrollLeft <= 4;
      if (next) next.disabled = track.scrollLeft >= max;
    };
    track.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync, { passive: true });
    sync();

    // Drag to scroll with a mouse.
    let down = false;
    let startX = 0;
    let startLeft = 0;
    let moved = false;
    track.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse") return;
      down = true;
      moved = false;
      startX = e.clientX;
      startLeft = track.scrollLeft;
      track.classList.add("is-dragging");
    });
    window.addEventListener("pointermove", (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      track.scrollLeft = startLeft - dx;
    });
    window.addEventListener("pointerup", () => {
      if (!down) return;
      down = false;
      track.classList.remove("is-dragging");
    });
    track.addEventListener("click", (e) => moved && e.preventDefault(), true);
    track.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") next?.click();
      if (e.key === "ArrowLeft") prev?.click();
    });
  });
}

/* ---------------- WhatsApp unit chooser ---------------- */
function initUnits(): void {
  const dialog = $<HTMLDialogElement>("#units-dialog");
  $$("[data-open-units]").forEach((el) =>
    el.addEventListener("click", (e) => {
      const direct = (el as HTMLElement).dataset.unitWa;
      e.preventDefault();
      if (direct) {
        track("whatsapp_click", { unit: document.body.dataset.unit, place: "fab" });
        window.open(direct, "_blank", "noopener");
        return;
      }
      if (dialog?.showModal) dialog.showModal();
      else location.hash = "#contato";
    }),
  );
  dialog?.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });
  document.addEventListener("click", (e) => {
    const a = (e.target as HTMLElement).closest<HTMLElement>("[data-track]");
    if (a) track("whatsapp_click", { unit: a.dataset.track?.replace("whatsapp_", ""), place: a.className || "link" });
    const tel = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="tel:"]');
    if (tel) track("phone_click", { phone: tel.getAttribute("href") });
  });
}

/* ---------------- Lead form ---------------- */
function maskPhone(v: string): string {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

function initForms(): void {
  $$<HTMLFormElement>("[data-lead-form]").forEach((form) => {
    const status = $(".form-status", form)!;
    const startedAt = Date.now();
    $$<HTMLInputElement>("[data-mask=phone]", form).forEach((i) => i.addEventListener("input", () => (i.value = maskPhone(i.value))));

    const setErr = (name: string, msg: string) => {
      const el = $(`#e-${name}`, form);
      const input = form.elements.namedItem(name) as HTMLInputElement | RadioNodeList | null;
      if (el) el.textContent = msg;
      const target = input instanceof RadioNodeList ? (input[0] as HTMLInputElement) : input;
      if (target) {
        target.setAttribute("aria-invalid", msg ? "true" : "false");
        if (el) target.setAttribute("aria-describedby", el.id);
      }
    };

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const data = Object.fromEntries(fd.entries()) as Record<string, string>;
      let ok = true;
      const nome = (data.nome || "").trim();
      setErr("nome", nome.length >= 3 ? "" : "Informe seu nome completo.");
      setErr("telefone", telefoneBrasileiro(data.telefone || "") ? "" : "Informe um telefone com DDD, por exemplo (35) 99999-9999.");
      const email = (data.email || "").trim();
      setErr("email", !email || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) ? "" : "Confira o e-mail: falta o @ ou o domínio.");
      setErr("unidade", data.unidade ? "" : "Escolha a unidade.");
      setErr("servico", data.servico ? "" : "Escolha o serviço de interesse.");
      ok = nome.length >= 3 && !!telefoneBrasileiro(data.telefone || "") && !!data.unidade && !!data.servico && (!email || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email));
      if (!ok) {
        status.textContent = "Revise os campos destacados.";
        status.className = "form-status is-error";
        $<HTMLElement>('[aria-invalid="true"]', form)?.focus();
        return;
      }
      if (data.website) return; // honeypot

      const unitName = data.unidade === "pocos" ? "Poços de Caldas" : "Varginha";
      const number = form.dataset[data.unidade === "pocos" ? "waPocos" : "waVarginha"];
      const msg = [`Olá! Sou ${nome} e gostaria de agendar uma consulta na unidade de ${unitName}.`, `Serviço de interesse: ${data.servico}.`, data.mensagem ? `Mensagem: ${data.mensagem}` : "", `Telefone: ${data.telefone}`].filter(Boolean).join("\n");
      const wa = `https://wa.me/${number}?text=${encodeURIComponent(msg)}`;
      window.open(wa, "_blank", "noopener");

      const payload = { ...data, origem: location.href, pagina: location.pathname, ...getAttribution(), elapsed: Date.now() - startedAt };
      delete (payload as Record<string, unknown>).website;
      fetch(form.action, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload), keepalive: true }).catch(() => {});
      track("generate_lead", { unit: data.unidade, service: data.servico });

      status.innerHTML = `Pedido enviado. Se a conversa não abriu, <a href="${wa}" target="_blank" rel="noopener">continue no WhatsApp de ${unitName}</a>.`;
      status.className = "form-status is-ok";
      form.reset();
    });
  });
}

/* ---------------- Map facade ---------------- */
function initMaps(): void {
  $$("[data-map]").forEach((box) => {
    const btn = $(".map-load", box);
    btn?.addEventListener("click", () => {
      const f = document.createElement("iframe");
      f.src = box.dataset.map!;
      f.title = "Mapa com a localização da clínica";
      f.loading = "lazy";
      f.referrerPolicy = "no-referrer-when-downgrade";
      f.allowFullscreen = true;
      box.appendChild(f);
      box.classList.add("is-loaded");
    });
  });
}

/* ---------------- Treatments index ---------------- */
function initTx(): void {
  $$("[data-tx]").forEach((tx) => {
    const items = $$("[data-tx-item]", tx);
    const imgs = $$("[data-tx-img]", tx);
    const set = (i: string) => {
      items.forEach((x) => x.classList.toggle("is-active", x.dataset.txItem === i));
      imgs.forEach((x) => x.classList.toggle("is-active", x.dataset.txImg === i));
    };
    items.forEach((it) => {
      it.addEventListener("mouseenter", () => set(it.dataset.txItem!));
      it.addEventListener("focusin", () => set(it.dataset.txItem!));
    });
  });
}

/* ---------------- Compare toggle ---------------- */
function initCompare(): void {
  $$("[data-compare]").forEach((c) => {
    const btns = $$<HTMLButtonElement>("[data-compare-btn]", c);
    btns.forEach((b) =>
      b.addEventListener("click", () => {
        c.dataset.show = b.dataset.compareBtn;
        btns.forEach((x) => x.setAttribute("aria-selected", String(x === b)));
      }),
    );
  });
}

/* ---------------- Prefetch fallback (when Speculation Rules are unsupported) ---------------- */
function initPrefetch(): void {
  const supports = (HTMLScriptElement as unknown as { supports?: (t: string) => boolean }).supports?.("speculationrules");
  if (supports) return;
  const done = new Set<string>();
  document.addEventListener(
    "pointerover",
    (e) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[href]");
      if (!a || a.origin !== location.origin || a.target === "_blank" || done.has(a.pathname)) return;
      done.add(a.pathname);
      const l = document.createElement("link");
      l.rel = "prefetch";
      l.href = a.pathname;
      document.head.appendChild(l);
    },
    { passive: true },
  );
}

/* ---------------- Tags de medição + aviso de cookies ---------------- */
const TRACK_COOKIES = /^(_ga.*|_gid|_gat.*|_gcl_.*|_fbp|_fbc|_clck|_clsk)$/;
type Fn = (...a: unknown[]) => void;

/** Apaga os cookies de medição no domínio atual e nos domínios pai. */
function clearTrackingCookies(): void {
  const parts = location.hostname.split(".");
  const hosts = [location.hostname, ...parts.slice(1, -1).map((_, i) => parts.slice(i + 1).join("."))].filter((h) => h.includes("."));
  for (const c of document.cookie.split("; ")) {
    const name = c.split("=")[0]!;
    if (!TRACK_COOKIES.test(name)) continue;
    const base = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
    document.cookie = base;
    for (const h of hosts) document.cookie = `${base}; domain=${h}`;
  }
}

/** A medição roda desde o primeiro carregamento (consentimento padrão "granted"); quem já recusou não carrega as tags. */
function initTags(): void {
  const id = document.body.dataset.gtm;
  if (!id || readChoice() === "no") return;
  const w = window as unknown as { dataLayer: unknown[]; gtag: Fn };
  w.dataLayer ||= [];
  w.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer.push(arguments);
  };
  w.gtag("consent", "default", { ad_storage: "granted", analytics_storage: "granted", ad_user_data: "granted", ad_personalization: "granted" });
  w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtm.js?id=${id}`;
  document.head.appendChild(s);
}

function initConsent(): void {
  const box = $<HTMLElement>("[data-consent]");
  if (!box) return;
  const fit = () => document.documentElement.style.setProperty("--consent-h", box.hidden ? "0px" : `${box.offsetHeight}px`);
  const show = (on: boolean) => {
    box.hidden = !on;
    document.body.classList.toggle("has-consent", on);
    fit();
  };
  const save = (v: "yes" | "no") => {
    const until = Date.now() + 365 * 864e5;
    try {
      localStorage.setItem(CONSENT_KEY, `${v}|${until}`);
    } catch {
      /* storage blocked */
    }
    document.cookie = `${CONSENT_KEY}=${v}|${until}; max-age=${365 * 86400}; path=/; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
    show(false);
  };
  if (!readChoice()) show(true);
  window.addEventListener("resize", fit, { passive: true });
  $("[data-consent-yes]", box)?.addEventListener("click", () => save("yes"));
  $("[data-consent-no]", box)?.addEventListener("click", () => {
    const w = window as unknown as { gtag?: Fn; fbq?: Fn; clarity?: Fn };
    w.gtag?.("consent", "update", { ad_storage: "denied", analytics_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
    w.fbq?.("consent", "revoke");
    w.clarity?.("consent", false);
    clearTrackingCookies();
    save("no");
  });
}

/* ---------------- Attribution (UTMs, click ids, landing, referrer) ---------------- */
const ATTR_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid", "gbraid", "wbraid"];
const ATTR_STORE = "p12_attr";

function captureAttribution(): void {
  try {
    const p = new URLSearchParams(location.search);
    const utm: Record<string, string> = {};
    for (const k of ATTR_KEYS) {
      const v = p.get(k);
      if (v) utm[k] = v.slice(0, 200);
    }
    const ref = document.referrer && !document.referrer.startsWith(location.origin) ? document.referrer.slice(0, 300) : "";
    if (Object.keys(utm).length) {
      localStorage.setItem(ATTR_STORE, JSON.stringify({ utm, landing: (location.pathname + location.search).slice(0, 300), referrer: ref, ts: Date.now() }));
    } else if (ref && !localStorage.getItem(ATTR_STORE)) {
      localStorage.setItem(ATTR_STORE, JSON.stringify({ utm: {}, landing: location.pathname.slice(0, 300), referrer: ref, ts: Date.now() }));
    }
  } catch {
    /* storage blocked: ignore */
  }
}

function getAttribution(): { utm: Record<string, string>; landing: string; referrer: string } {
  try {
    const a = JSON.parse(localStorage.getItem(ATTR_STORE) || "null");
    if (a && Date.now() - a.ts < 90 * 864e5) return { utm: a.utm || {}, landing: a.landing || "", referrer: a.referrer || "" };
  } catch {
    /* ignore */
  }
  return { utm: {}, landing: "", referrer: "" };
}

function boot(): void {
  captureAttribution();
  initHeader();
  initDrawer();
  initReveal();
  initCounters();
  initScrollProgress();
  initModules();
  initScrollFx();
  initCarousels();
  initUnits();
  initForms();
  initMaps();
  initTx();
  initCompare();
  initPrefetch();
  initTags();
  initConsent();
  document.documentElement.classList.add("is-ready");
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();

export {};
