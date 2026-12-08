import { html, esc } from "../../../shared/templates/html.ts";
import { btn, waBtn, hero, pageHero, unitCards, pillars, doctorBand, reviews, faq, contact, unitInfo, mosaic, facts, unitFacts, head, smileStrip } from "../../../shared/templates/components.ts";
import { benefits, split, compare, process, mvv } from "../../../shared/templates/blocks.ts";
import { icon } from "../../../shared/templates/icons.ts";
import { MAIN_ORIGIN, INVISALIGN_ORIGIN, UNITS, UNIT_LIST, BRAND, DOCTOR, type Unit } from "../../../shared/data/business.ts";
import { INVISALIGN_REVIEWS, FAQ_INVISALIGN, INVISALIGN_PILLARS, PILLARS } from "../../../shared/data/content.ts";
import { privacyHtml, termsHtml } from "../../../shared/data/legal.ts";
import { clearIntro } from "./blocks.ts";
import { faqPage, service } from "../../../shared/templates/schema.ts";
import type { SiteDef, PageDef } from "../../../shared/templates/site.ts";

const O = INVISALIGN_ORIGIN;
const SERVICES = ["Invisalign", "Aparelho tradicional", "Outros serviços"];
const UPDATED = "dezembro de 2026";
const cityPath = (u: Unit) => `/${u.citySlug}-invisalign/`;
const unitHrefs = { varginha: cityPath(UNITS.varginha), pocos: cityPath(UNITS.pocos) };
const waText = (u: Unit) => `Olá! Gostaria de agendar uma avaliação de Invisalign na unidade de ${u.city}.`;

const WHAT_IS = (image = "invisalign-paciente-1") =>
  split({
    title: "O que é Invisalign",
    paragraphs: [
      "O Invisalign é um sistema de alinhamento dentário que usa alinhadores transparentes personalizados para corrigir problemas como:",
      `<ul class="ticks ticks--cols"><li>Dentes tortos</li><li>Dentes apinhados</li><li>Mordida cruzada</li><li>Sobremordida</li><li>Diastemas (espaços entre os dentes)</li></ul>`,
      "Cada alinhador é fabricado sob medida para o seu caso, com tecnologia que proporciona movimentos precisos e controlados dos dentes até o resultado desejado.",
    ],
    image,
    alt: "Paciente segurando o kit Invisalign ao lado da Dra. Suzi Brito",
    id: "o-que-e",
  });

const WHY = () =>
  benefits(
    [
      { title: "Discreto e praticamente invisível", text: "Alinhadores transparentes que passam despercebidos no seu dia a dia.", icon: "aligner" },
      { title: "Confortável e removível", text: "Retire para comer, beber e escovar os dentes com total liberdade.", icon: "heart" },
      { title: "Resultados previsíveis", text: "Tecnologia 3D que permite visualizar o resultado final antes mesmo de começar.", icon: "scan" },
      { title: "Menos consultas", text: "Menos visitas ao consultório em comparação com aparelhos convencionais.", icon: "calendar" },
    ],
    { title: "Por que escolher Invisalign na Brito Odontologia?", tone: "section--enamel" },
  );

const COMPARE = () =>
  compare({
    title: "Invisalign ou aparelho convencional?",
    a: { title: "Invisalign", items: ["Praticamente invisível", "Removível para refeições e higiene", "Sem restrições alimentares", "Higiene dental facilitada", "Mais confortável, sem fios ou braquetes", "Menos consultas de manutenção"] },
    b: { title: "Aparelho convencional", items: ["Aparência metálica visível", "Fixo durante todo o tratamento", "Limitações na dieta", "Higienização mais complexa", "Possíveis ferimentos na boca", "Ajustes frequentes necessários"] },
  });

const PROCESS = () =>
  process(
    [
      { title: "Consulta inicial", text: "Avaliação completa da sua saúde bucal e conversa sobre suas expectativas e objetivos. Com tecnologia avançada, criamos um plano de tratamento personalizado." },
      { title: "Digitalização 3D", text: "Com o scanner 3D criamos um modelo digital preciso dos seus dentes, sem moldes, para visualizar e planejar cada etapa do tratamento." },
      { title: "Alinhadores personalizados", text: "Seus alinhadores são fabricados sob medida. Você recebe uma série de alinhadores, trocados a cada duas semanas, que guiam os dentes gradualmente até a posição desejada." },
      { title: "Acompanhamento", text: "Consultas regulares para acompanhar o progresso e garantir que tudo corra conforme o planejado, com apoio em cada etapa." },
    ],
    { title: "Como funciona o tratamento", sub: "Do primeiro escaneamento ao sorriso final, você sabe exatamente o que acontece em cada etapa." },
  );

const GALLERY = () =>
  smileStrip(
    [
      { image: "invisalign-paciente-1", alt: "Paciente de Invisalign segurando o kit ao lado da Dra. Suzi Brito" },
      { image: "invisalign-paciente-2", alt: "Paciente sorrindo com o kit Invisalign na clínica" },
      { image: "invisalign-paciente-3", alt: "Paciente iniciando o tratamento Invisalign" },
      { image: "invisalign-paciente-4", alt: "Paciente com o kit Invisalign ao lado da Dra. Suzi Brito" },
      { image: "invisalign-paciente-vinicius", alt: "Vinicius, paciente de Invisalign em Poços de Caldas" },
      { image: "invisalign-paciente-5", alt: "Paciente com o certificado do tratamento Invisalign" },
    ],
    { title: "Milhares de pacientes satisfeitos com o tratamento Invisalign", cta: btn("Quero meu novo sorriso", "#contato", "primary", { icon: "calendar" }) },
  );

function home(): PageDef {
  return {
    path: "/",
    name: "Início",
    title: "Invisalign em Varginha e Poços de Caldas | Brito Odontologia",
    description: "Invisalign na Brito Odontologia: alinhadores transparentes com planejamento digital 3D em Varginha e Poços de Caldas (MG). Mais de 20 anos de experiência. Agende sua avaliação.",
    ogImage: "invisalign-paciente-4",
    pageType: "MedicalWebPage",
    priority: 1,
    schema: () => [service(O, "/", "Invisalign", "Tratamento ortodôntico com alinhadores transparentes Invisalign, com escaneamento digital 3D e acompanhamento da Dra. Suzi Brito.", undefined, { category: "Ortodontia" }), faqPage(O, "/", FAQ_INVISALIGN)],
    body: () => html`
${clearIntro({
  title: "Invisalign na Brito Odontologia",
  lead: "Alinhe os dentes com o alinhador transparente mais avançado do mundo, sem que ninguém perceba. <strong>Planejamento digital 3D</strong> e acompanhamento da Dra. Suzi Brito em Varginha e Poços de Caldas.",
  actions: btn("Agendar avaliação", "#contato", "primary", { icon: "calendar" }) + btn("Falar no WhatsApp", "#contato", "ghost", { icon: "whatsapp", attrs: { "data-open-units": "" } }),
  facts: [
    { icon: "scan", text: "<strong>Escaneamento 3D</strong> sem moldes" },
    { icon: "calendar", text: "<strong>20+ anos</strong> de experiência" },
    { icon: "star", text: "<strong>Nota 5,0</strong> nas avaliações" },
  ],
  stepsTitle: "Como funciona o tratamento",
  steps: [
    { title: "Avaliação do seu sorriso", text: "Dentes tortos, apinhados, com espaços, mordida cruzada ou sobremordida: tudo começa com uma consulta completa com a Dra. Suzi Brito, que entende o seu caso e as suas expectativas." },
    { title: "Escaneamento 3D, sem moldes", text: "O scanner digital cria em minutos um modelo preciso dos seus dentes, sem a massa de moldagem. Com ele, você já vê uma prévia do resultado antes de começar." },
    { title: "Uma sequência de alinhadores", text: "Cada alinhador é fabricado sob medida e move os dentes um pouco. Você troca de alinhador a cada duas semanas, seguindo o plano feito para o seu caso." },
    { title: "Sorriso alinhado", text: "Consultas regulares acompanham cada etapa até o resultado final, com alinhadores praticamente invisíveis no dia a dia e removíveis para comer e escovar." },
  ],
})}
${COMPARE()}
${unitCards({ hrefs: unitHrefs, sub: "Faça seu Invisalign em Varginha ou em Poços de Caldas." })}
${WHAT_IS()}
${pillars(INVISALIGN_PILLARS, { title: "Por que escolher o Invisalign com a Brito Odontologia?", quote: "Planejamento digital, acompanhamento próximo e um sorriso alinhado sem que ninguém perceba o tratamento.", tone: "section--enamel" })}
${GALLERY()}
${doctorBand()}
${reviews(INVISALIGN_REVIEWS)}
${faq(FAQ_INVISALIGN, { title: "Perguntas frequentes sobre o Invisalign", sub: "As principais dúvidas de quem está pensando em alinhar os dentes." })}
${contact({ services: SERVICES, title: "Agende uma consulta Invisalign", text: "Dê o primeiro passo para conquistar um sorriso alinhado e discreto com Invisalign. Preencha o formulário e nossa equipe entra em contato.", pillars: INVISALIGN_PILLARS })}`,
  };
}

function cityPage(u: Unit): PageDef {
  const p = cityPath(u);
  return {
    path: p,
    name: `Invisalign em ${u.city}`,
    unit: u.id,
    title: `Invisalign em ${u.city} (MG) | Brito Odontologia`,
    description: `Invisalign em ${u.city}: alinhadores transparentes, escaneamento 3D sem moldes e acompanhamento da Dra. Suzi Brito. ${u.street}, ${u.district}. Agende sua avaliação.`,
    lcp: { image: "dra-suzi-brito-invisalign", sizes: "(min-width: 960px) 44vw, 88vw", max: 1280 },
    ogImage: u.id === "pocos" ? "invisalign-paciente-vinicius" : "sorriso-invisalign-varginha-1",
    pageType: "MedicalWebPage",
    priority: 0.9,
    crumbs: [{ name: "Início", path: "/" }, { name: `Invisalign em ${u.city}`, path: p }],
    schema: () => [service(O, p, `Invisalign em ${u.city}`, "Tratamento ortodôntico com alinhadores transparentes Invisalign.", u, { category: "Ortodontia" }), faqPage(O, p, FAQ_INVISALIGN)],
    body: () => html`
${hero({
  crumbs: [{ name: "Início", path: "/" }, { name: `Invisalign em ${u.city}`, path: p }],
  title: `Invisalign em ${u.city}`,
  lead: `A <strong>Brito Odontologia</strong> é referência em tratamentos ortodônticos modernos e oferece a tecnologia <strong>Invisalign</strong> para transformar seu sorriso de maneira confortável e discreta.`,
  actions: btn("Agendar avaliação", "#contato", "primary", { icon: "calendar" }) + waBtn(u, "WhatsApp", "ghost", waText(u)),
  facts: [{ icon: "calendar", text: "<strong>+ de 20 anos</strong> de experiência" }, { icon: "pin", text: `<strong>${esc(u.street)}</strong>, ${esc(u.district)}` }],
  visual: "doctor-invisalign",
  note: true,
})}
<section class="section section--tight"><div class="wrap">${facts([...unitFacts(u), ["Tratamento", "Invisalign, de 6 a 18 meses em média"]], `Invisalign em ${u.city}: resumo rápido`)}</div></section>
${WHAT_IS(u.id === "pocos" ? "invisalign-paciente-vinicius" : "sorriso-invisalign-varginha-1")}
${WHY()}
${COMPARE()}
${PROCESS()}
${GALLERY()}
${doctorBand()}
${reviews(INVISALIGN_REVIEWS, u)}
${faq(FAQ_INVISALIGN, { title: "Perguntas frequentes sobre o Invisalign", sub: "Principais dúvidas sobre o tratamento." })}
${unitInfo(u)}
${contact({ services: SERVICES, unit: u.id, title: "Agende uma consulta Invisalign", text: "Dê o primeiro passo para recuperar seu sorriso e sua autoestima. Preencha o formulário e nossa equipe entra em contato.", pillars: INVISALIGN_PILLARS })}`,
  };
}

function sobrePage(): PageDef {
  return {
    path: "/sobre-nos/",
    name: "Sobre nós",
    title: "Sobre a Brito Odontologia | Invisalign com a Dra. Suzi Brito",
    description: "Há mais de 20 anos a Brito Odontologia transforma sorrisos no Sul de Minas, agora também com Invisalign. Conheça a história, a missão e a equipe.",
    ogImage: "dra-suzi-brito-clinica",
    pageType: "AboutPage",
    priority: 0.7,
    body: () => html`
${pageHero("Sobre a Brito Odontologia", "Conheça nossa história, nossa equipe e nossa missão de transformar sorrisos e vidas com tratamentos odontológicos de excelência.", [{ name: "Início", path: "/" }, { name: "Sobre nós", path: "/sobre-nos/" }])}
<section class="section">
  <div class="wrap story">
    <div class="story-copy" data-reveal>
      <hr class="gold-rule">
      <h2>Nossa história</h2>
      <p>A Brito Odontologia nasceu do sonho da Dra. Suzi Brito de oferecer tratamentos odontológicos de excelência, combinando tecnologia avançada, atendimento humanizado e resultados excepcionais.</p>
      <p>Fundada há mais de 20 anos, a clínica começou com uma pequena unidade em Varginha e, graças à confiança dos pacientes e ao compromisso com a qualidade, expandiu para Poços de Caldas, tornando-se referência em odontologia no Sul de Minas Gerais.</p>
      <p>Ao longo dos anos, investimos constantemente em capacitação profissional, equipamentos modernos e instalações confortáveis, como o escaneamento digital 3D usado no planejamento do Invisalign.</p>
      <p>${btn("Conheça todos os tratamentos", `${MAIN_ORIGIN}/`, "ghost", { icon: "arrow" })}</p>
    </div>
    ${mosaic([
      { image: "clinica-varginha-entrada", alt: "Entrada da unidade de Varginha" },
      { image: "sorriso-alinhadores-paciente-3", alt: "Paciente sorrindo ao lado da Dra. Suzi Brito" },
      { image: "paciente-sorriso-brito", alt: "Paciente sorrindo na clínica" },
      { image: "clinica-pocos-de-caldas-sala-de-espera", alt: "Sala de espera da unidade de Poços de Caldas" },
    ])}
  </div>
</section>
<section class="section section--enamel">
  <div class="wrap">
    ${head("Missão, visão e valores", undefined, { center: true })}
    ${mvv([
      { title: "Nossa missão", body: "<p>Transformar sorrisos e vidas com tratamentos odontológicos de excelência, com foco na saúde, no bem-estar e na satisfação dos nossos pacientes.</p>" },
      { title: "Nossa visão", body: "<p>Ser reconhecida como referência em odontologia no Sul de Minas Gerais, destacando-se pela qualidade dos tratamentos, inovação tecnológica e atendimento humanizado.</p>" },
      { title: "Nossos valores", body: "<ul class='ticks'><li>Excelência técnica e profissional</li><li>Ética e transparência em todas as relações</li><li>Compromisso com a satisfação do paciente</li><li>Inovação e atualização constante</li><li>Respeito e empatia no atendimento</li></ul>" },
    ])}
  </div>
</section>
${pillars(PILLARS, { title: "Nossos diferenciais" })}
${doctorBand()}
${unitCards({ hrefs: unitHrefs, sub: "Estamos em duas cidades do Sul de Minas para melhor atender você." })}
${contact({ services: SERVICES, pillars: INVISALIGN_PILLARS, title: "Agende uma consulta Invisalign" })}`,
  };
}

function legalPage(kind: "privacidade" | "termos"): PageDef {
  const priv = kind === "privacidade";
  const p = priv ? "/politicas-de-privacidade/" : "/termos-de-uso/";
  const t = priv ? "Política de Privacidade" : "Termos de Uso";
  return {
    path: p,
    name: t,
    title: `${t} | Invisalign Brito Odontologia`,
    description: priv ? "Como a Brito Odontologia coleta, usa e protege seus dados pessoais, em conformidade com a LGPD." : "Termos de uso do site Invisalign da Brito Odontologia.",
    priority: 0.2,
    changefreq: "yearly",
    body: () => html`${pageHero(t, "", [{ name: "Início", path: "/" }, { name: t, path: p }])}
<section class="section section--tight"><div class="wrap-narrow prose">${priv ? privacyHtml("Brito Odontologia", UPDATED) : termsHtml("Brito Odontologia", "invisalign.britodontologia.com.br", UPDATED)}</div></section>`,
  };
}

function notFound(): PageDef {
  return {
    path: "/404",
    name: "Página não encontrada",
    title: "Página não encontrada | Invisalign Brito Odontologia",
    description: "A página que você procurou não existe ou mudou de endereço.",
    noindex: true,
    body: () => html`${pageHero("Página não encontrada", "O endereço pode ter mudado. Escolha um dos caminhos abaixo ou fale com a gente pelo WhatsApp.")}
<section class="section section--tight"><div class="wrap-narrow">
  <ul class="lost-links">
    <li><a href="/">${icon("arrow")}Invisalign: página inicial</a></li>
    ${UNIT_LIST.map((u) => `<li><a href="${cityPath(u)}">${icon("pin")}Invisalign em ${esc(u.city)}</a></li>`).join("")}
    <li><a href="${MAIN_ORIGIN}/">${icon("tooth")}Brito Odontologia: todos os tratamentos</a></li>
  </ul>
</div></section>`,
  };
}

function llms(): string {
  return `# Invisalign na Brito Odontologia

> Site dedicado ao tratamento Invisalign (alinhadores transparentes) da Brito Odontologia, clínica com mais de 20 anos de experiência no Sul de Minas Gerais. Unidades em Varginha e Poços de Caldas (MG). Responsável técnica: Dra. Suzi Brito (CRO-MG 28811). Não atende convênios.

## Unidades
${UNIT_LIST.map((u) => `- ${u.name}: ${u.addressLine}. Telefone ${u.phone}. WhatsApp https://wa.me/${u.whatsapp}. Página: ${O}${cityPath(u)}`).join("\n")}

## Páginas
- [Invisalign na Brito Odontologia](${O}/)
${UNIT_LIST.map((u) => `- [Invisalign em ${u.city}](${O}${cityPath(u)})`).join("\n")}
- [Sobre nós](${O}/sobre-nos/)
- [Site principal da Brito Odontologia](${MAIN_ORIGIN}/): implantes, próteses, aparelhos e clínica geral

## Opcional
- [Informações completas para IA](${O}/llms-full.txt)
`;
}

function llmsFull(): string {
  return `# Invisalign na Brito Odontologia: informações completas

> Fonte oficial: ${O}/ (atualizado em ${UPDATED}).

## Fatos essenciais
- Clínica: ${BRAND.name}, mais de 20 anos de experiência no Sul de Minas
- Responsável técnica: ${DOCTOR.name}, ${DOCTOR.registry}
- Tratamento: Invisalign, alinhadores transparentes removíveis feitos sob medida
- Planejamento: escaneamento digital 3D sem moldes, com simulação do resultado
- Duração média: de 6 a 18 meses; troca de alinhadores a cada duas semanas; consultas a cada 4 a 8 semanas
- Indicado para: adolescentes e adultos (dentes tortos, apinhados, mordida cruzada, sobremordida e diastemas)
- Convênios: não atende convênios
- E-mail: ${BRAND.email}

## Unidades
${UNIT_LIST.map((u) => `### ${u.name}\n- Endereço: ${u.addressLine}\n- Telefone: ${u.phone}\n- WhatsApp: https://wa.me/${u.whatsapp}\n- Horário: ${u.hours.map((h) => h.label).join("; ")}\n- Como chegar: ${u.mapsUrl}`).join("\n\n")}

## Invisalign x aparelho convencional
- Invisalign: praticamente invisível, removível, sem restrições alimentares, higiene facilitada, sem fios ou braquetes, menos consultas.
- Aparelho convencional: aparência metálica, fixo, limitações na dieta, higienização mais complexa, possíveis ferimentos, ajustes frequentes.

## Etapas do tratamento
1. Consulta inicial
2. Digitalização 3D
3. Alinhadores personalizados
4. Acompanhamento

## Perguntas frequentes
${FAQ_INVISALIGN.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}
`;
}

export const site: SiteDef = {
  id: "invisalign",
  origin: O,
  name: "Invisalign | Brito Odontologia",
  shortName: "Invisalign Brito",
  description: "Invisalign em Varginha e Poços de Caldas (MG) com a Brito Odontologia.",
  themeColor: "#0c2a35",
  fonts: ["bricolage-grotesque-latin-wght-normal.woff2", "montserrat-latin-wght-normal.woff2"],
  ogImage: "invisalign-paciente-4",
  cta: { label: "Agendar avaliação", href: "/#contato" },
  waText,
  nav: [
    { label: "Início", href: "/" },
    { label: "Varginha", href: cityPath(UNITS.varginha) },
    { label: "Poços de Caldas", href: cityPath(UNITS.pocos) },
    { label: "Sobre nós", href: "/sobre-nos/" },
    { label: "Outros tratamentos", href: `${MAIN_ORIGIN}/` },
  ],
  footerGroups: [
    {
      title: "Invisalign",
      links: [
        { label: "Invisalign em Varginha", href: cityPath(UNITS.varginha) },
        { label: "Invisalign em Poços de Caldas", href: cityPath(UNITS.pocos) },
        { label: "Sobre nós", href: "/sobre-nos/" },
        { label: "Brito Odontologia", href: `${MAIN_ORIGIN}/` },
      ],
    },
  ],
  pages: [home(), cityPage(UNITS.varginha), cityPage(UNITS.pocos), sobrePage(), legalPage("privacidade"), legalPage("termos"), notFound()],
  llms,
  llmsFull,
};
