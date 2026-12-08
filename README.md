# Brito Odontologia — sites

Este repositório contém os dois sites da Brito Odontologia, feitos em HTML, CSS e TypeScript e servidos por Cloudflare Workers com Static Assets:

| Site | Domínio | Worker | Pasta |
| --- | --- | --- | --- |
| Principal | `britodontologia.com.br` | `britodontologia` | `sites/main` |
| Invisalign | `invisalign.britodontologia.com.br` | `britodontologia-invisalign` | `sites/invisalign` |

Os dois sites compartilham os templates, os estilos, os dados da clínica e o código do Worker. Cada um tem o próprio `wrangler.jsonc` e é publicado como um projeto separado na Cloudflare.

## Comandos

Requisitos: Node 20 ou mais recente e `npm install`.

```bash
npm run dev:main          # build + servidor local em http://127.0.0.1:8791
npm run dev:invisalign    # build + servidor local em http://127.0.0.1:8792
npm run build             # gera sites/main/dist e sites/invisalign/dist
npm run check             # typecheck + verificação dos links internos (rode depois do build)
npm run deploy:main       # build + publica o Worker britodontologia
npm run deploy:invisalign # build + publica o Worker britodontologia-invisalign
npm run deploy            # publica os dois
```

O primeiro build processa todas as imagens e leva alguns segundos. Depois disso, as variantes ficam em `.cache/img` e os builds seguintes levam cerca de 1 segundo.

## Estrutura

```
assets/images/            originais das imagens (nomes já pensados para SEO)
shared/
  data/business.ts        endereços, telefones, WhatsApp, horários, CRO, CNPJ (NAP)
  data/content.ts         depoimentos, avaliações, FAQs, especialidades
  data/legal.ts           política de privacidade (LGPD) e termos de uso
  templates/              componentes HTML (template literals), layout, schema.org, ícones, mandala
  styles/                 base.css, components.css, motion.css (o build junta e minifica tudo)
  client/app.ts           JS da página: menu, animações de scroll, carrosséis, formulário, GTM tardio
  worker/handler.ts       Worker: redirects 301, 410 para URLs antigas do WordPress, /api/lead, 404
sites/<id>/
  src/site.ts             páginas, menu, textos e llms.txt do site
  src/redirects.ts        redirects das URLs antigas
  src/worker.ts           entrada do Worker
  wrangler.jsonc          configuração do Worker
scripts/
  build.ts                gera o dist: HTML, CSS e JS inline/hasheado, imagens, fontes, ícones, SEO
  images.ts               pipeline de imagens com sharp (AVIF + WebP, várias larguras, cache)
  check-links.ts          confere se todo link interno aponta para um arquivo que existe
```

Para mudar um telefone, endereço ou horário, edite só `shared/data/business.ts`. O valor é repetido em todas as páginas, no rodapé, no JSON-LD, no `llms.txt` e nos links de WhatsApp.

Para criar uma página, adicione um objeto em `pages` no `sites/<id>/src/site.ts`. Ela entra automaticamente no sitemap, no menu (se você incluir em `nav`) e no `llms.txt`.

## O que o build gera

- **HTML** pré-renderizado de cada página, com o CSS inline e o JS em módulo com hash no nome.
- **Imagens** em AVIF e WebP, em 360, 640, 960, 1280, 1600 e 2000 px (limitadas ao tamanho do original), servidas com `<picture>`, `srcset`, `width` e `height`, cor de fundo de placeholder e `preload` com `fetchpriority="high"` na imagem principal de cada página.
- **Fontes** Marcellus e Montserrat Variable hospedadas no próprio site (woff2, subconjunto latin), com `preload`.
- **SEO**: `sitemap.xml` com imagens, `robots.txt` liberando buscadores e assistentes de IA, `canonical`, Open Graph com imagem 1200×630 por página, `theme-color`, ícones e `site.webmanifest`.
- **GEO e AEO**: JSON-LD com `MedicalOrganization`, `Dentist` para cada unidade (endereço, coordenadas, horário), `Person` (Dra. Suzi Brito), `Service`, `FAQPage`, `BreadcrumbList` e `Speakable`; `llms.txt` e `llms-full.txt` com os fatos da clínica em texto simples.
- **Desempenho**: Speculation Rules para pré-carregar a próxima página, View Transitions entre páginas, mapa do Google carregado só no clique e Google Tag Manager carregado após interação ou 4,5 s.
- **`_headers`**: cabeçalhos de segurança, cache imutável para `/assets` e `/fonts`, e 30 dias para `/img`.

## Formulário de contato

O formulário abre o WhatsApp da unidade escolhida com a mensagem preenchida e, ao mesmo tempo, envia os dados para `POST /api/lead`. O Worker valida os campos, descarta bots (campo isca e tempo mínimo de preenchimento) e:

- se o secret `LEAD_WEBHOOK_URL` existir, encaminha o lead em JSON para essa URL (n8n, Make, CRM etc.);
- se não existir, registra o lead nos logs do Worker com o telefone e o e-mail mascarados.

```bash
npx wrangler secret put LEAD_WEBHOOK_URL   -c sites/main/wrangler.jsonc
npx wrangler secret put LEAD_WEBHOOK_TOKEN -c sites/main/wrangler.jsonc   # opcional, enviado no header x-webhook-token
```

Repita com `-c sites/invisalign/wrangler.jsonc` para o site Invisalign.

## Domínios de produção

Hoje os Workers respondem só nos endereços `*.workers.dev`. Os domínios oficiais continuam apontando para o WordPress.

Para trocar, faça isto em cada `sites/<id>/wrangler.jsonc`:

1. Coloque uma vírgula depois da linha `"vars": { ... }`.
2. Descomente o bloco `"routes"`.
3. Rode `npm run deploy:<id>`.

A Cloudflare cria os registros DNS e o certificado sozinha, desde que a zona `britodontologia.com.br` esteja na mesma conta. Se já existir um registro A, AAAA ou CNAME para o mesmo nome, apague esse registro antes.

As URLs antigas do WordPress já estão tratadas. Os endereços que mudaram recebem 301 (`sites/<id>/src/redirects.ts`), e `/wp-content`, `/wp-admin`, `/feed` e similares respondem 410, para o Google removê-los do índice mais rápido. Depois da troca, envie o novo `sitemap.xml` no Google Search Console.

## Deploy automático (opcional)

Para publicar a cada push na `main`, conecte o repositório em **Workers & Pages → (Worker) → Settings → Builds** e crie uma configuração para cada Worker:

| Worker | Build command | Deploy command | Root directory |
| --- | --- | --- | --- |
| `britodontologia` | `npm run build:main` | `npx wrangler deploy -c sites/main/wrangler.jsonc` | `/` |
| `britodontologia-invisalign` | `npm run build:invisalign` | `npx wrangler deploy -c sites/invisalign/wrangler.jsonc` | `/` |

---

Desenvolvido por [P12 Digital](https://p12digital.com.br/).
