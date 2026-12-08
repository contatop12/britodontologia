/**
 * Cloudflare Worker shared by both sites.
 * Static files are served by Workers Static Assets; this code only runs for
 * /api/* and for paths that have no matching asset (redirects, 410, 404).
 */

export interface Env {
  ASSETS: Fetcher;
  /** Optional: URL (e.g. n8n webhook) that receives each lead as JSON. Set with `wrangler secret put LEAD_WEBHOOK_URL`. */
  LEAD_WEBHOOK_URL?: string;
  /** Optional shared secret sent as `x-webhook-token` to the webhook. */
  LEAD_WEBHOOK_TOKEN?: string;
  SITE_ID?: string;
}

const SECURITY_HEADERS: Record<string, string> = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "SAMEORIGIN",
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
};

function withHeaders(res: Response, extra: Record<string, string> = {}): Response {
  const r = new Response(res.body, res);
  for (const [k, v] of Object.entries({ ...SECURITY_HEADERS, ...extra })) r.headers.set(k, v);
  return r;
}

function json(data: unknown, status = 200): Response {
  return withHeaders(new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } }));
}

const GONE = [/^\/wp-(content|admin|includes|json)\b/, /^\/wp-login\.php/, /^\/xmlrpc\.php/, /\/feed\/?$/, /^\/comments\//, /^\/\?p=\d+/];

interface Lead {
  nome?: string;
  telefone?: string;
  email?: string;
  unidade?: string;
  servico?: string;
  mensagem?: string;
  origem?: string;
  elapsed?: number;
}

async function handleLead(req: Request, env: Env, ctx: ExecutionContext, site: string): Promise<Response> {
  if (req.method === "OPTIONS") return new Response(null, { status: 204 });
  if (req.method !== "POST") return json({ ok: false, error: "Método não permitido." }, 405);
  const url = new URL(req.url);
  const origin = req.headers.get("origin");
  if (origin && new URL(origin).host !== url.host) return json({ ok: false, error: "Origem inválida." }, 403);
  const len = Number(req.headers.get("content-length") || 0);
  if (len > 10_000) return json({ ok: false, error: "Mensagem muito grande." }, 413);

  let body: Lead;
  try {
    body = (await req.json()) as Lead;
  } catch {
    return json({ ok: false, error: "Envie os dados em JSON." }, 400);
  }
  const clean = (v: unknown, max = 300) => String(v ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max);
  const lead = {
    nome: clean(body.nome, 120),
    telefone: clean(body.telefone, 30),
    email: clean(body.email, 160),
    unidade: body.unidade === "pocos" ? "Poços de Caldas" : body.unidade === "varginha" ? "Varginha" : "",
    servico: clean(body.servico, 80),
    mensagem: clean(body.mensagem, 1500),
    origem: clean(body.origem, 300),
    site,
    recebidoEm: new Date().toISOString(),
    pais: (req as Request & { cf?: { country?: string } }).cf?.country ?? "",
  };
  const digits = lead.telefone.replace(/\D/g, "");
  if (lead.nome.length < 3 || digits.length < 10 || !lead.unidade) return json({ ok: false, error: "Preencha nome, telefone com DDD e unidade." }, 422);
  // Bots usually submit instantly.
  if (typeof body.elapsed === "number" && body.elapsed < 1500) return json({ ok: true });

  if (env.LEAD_WEBHOOK_URL) {
    ctx.waitUntil(
      fetch(env.LEAD_WEBHOOK_URL, {
        method: "POST",
        headers: { "content-type": "application/json", ...(env.LEAD_WEBHOOK_TOKEN ? { "x-webhook-token": env.LEAD_WEBHOOK_TOKEN } : {}) },
        body: JSON.stringify(lead),
      }).catch((e) => console.error("lead webhook failed", e)),
    );
  } else {
    console.log("lead", JSON.stringify({ ...lead, telefone: `***${digits.slice(-4)}`, email: lead.email ? "***" : "" }));
  }
  return json({ ok: true });
}

export function createWorker(opts: { site: string; redirects: Record<string, string>; canonicalHost: string }): ExportedHandler<Env> {
  return {
    async fetch(req, env, ctx) {
      const url = new URL(req.url);

      // www -> apex (only on the production hostname)
      if (url.hostname === `www.${opts.canonicalHost}`) {
        url.hostname = opts.canonicalHost;
        return Response.redirect(url.toString(), 301);
      }

      if (url.pathname.startsWith("/api/lead")) return handleLead(req, env, ctx, opts.site);
      if (url.pathname.startsWith("/api/")) return json({ ok: false, error: "Rota não encontrada." }, 404);

      // Legacy WordPress URLs
      const path = url.pathname.endsWith("/") || url.pathname.includes(".") ? url.pathname : `${url.pathname}/`;
      const target = opts.redirects[path] ?? opts.redirects[url.pathname];
      if (target) return Response.redirect(new URL(target, url).toString(), 301);
      if (url.searchParams.has("p") && url.pathname === "/") return Response.redirect(new URL("/", url).toString(), 301);
      if (GONE.some((re) => re.test(url.pathname + url.search))) {
        return withHeaders(new Response("Este conteúdo foi removido.", { status: 410, headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=86400" } }));
      }

      // Anything else: try the static asset, fall back to the custom 404 page.
      const res = await env.ASSETS.fetch(req);
      if (res.status !== 404) return res;
      const page = await env.ASSETS.fetch(new Request(new URL("/404.html", url), req));
      return withHeaders(new Response(page.body, { status: 404, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" } }));
    },
  };
}
