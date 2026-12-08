import { html, esc } from "../../../shared/templates/html.ts";
import { btn, waBtn, hero, pageHero, unitCards, pillars, doctorBand, testimonials, reviews, faq, contact, unitInfo, specialties, mosaic, facts, unitFacts, head, smileStrip } from "../../../shared/templates/components.ts";
import { treatmentsIndex, serviceCards, benefits, split, cases, types, mvv, band } from "../../../shared/templates/blocks.ts";
import { icon } from "../../../shared/templates/icons.ts";
import { MAIN_ORIGIN, INVISALIGN_ORIGIN, UNITS, UNIT_LIST, BRAND, DOCTOR, type Unit } from "../../../shared/data/business.ts";
import { TESTIMONIALS, REVIEWS, SPECIALTIES, FAQ_IMPLANTES, FAQ_APARELHOS, FAQ_GERAL, PILLARS } from "../../../shared/data/content.ts";
import { privacyHtml, termsHtml } from "../../../shared/data/legal.ts";
import { faqPage, service } from "../../../shared/templates/schema.ts";
import type { SiteDef, PageDef } from "../../../shared/templates/site.ts";

const O = MAIN_ORIGIN;
const SERVICES = ["Implantes e próteses", "Aparelhos e alinhadores", "Invisalign", "Limpeza e prevenção", "Procedimentos estéticos", "Outros serviços"];
const UPDATED = "dezembro de 2026";

const path = {
  unit: (u: Unit) => `/${u.citySlug}/`,
  implantes: (u: Unit) => `/implantes-e-proteses-${u.citySlug}/`,
  aparelhos: (u: Unit) => `/aparelhos-e-alinhadores-em-${u.citySlug}/`,
  outros: (u: Unit) => `/outros-servicos-${u.citySlug}/`,
  invisalign: (u: Unit) => `${INVISALIGN_ORIGIN}/${u.citySlug}-invisalign/`,
};

const unitHrefs = { varginha: path.unit(UNITS.varginha), pocos: path.unit(UNITS.pocos) };

/* ------------------------------------------------------------------ */
/* Pages                                                               */
/* ------------------------------------------------------------------ */

function home(): PageDef {
  return {
    path: "/",
    name: "Início",
    title: "Brito Odontologia | Dentista em Varginha e Poços de Caldas (MG)",
    description: "Clínica odontológica com mais de 20 anos no Sul de Minas. Implantes, próteses, aparelhos, alinhadores e Invisalign em Varginha e Poços de Caldas. Agende sua consulta.",
    lcp: { image: "dra-suzi-brito-dentista", sizes: "(min-width: 960px) 44vw, 88vw", max: 1280 },
    ogImage: "dra-suzi-brito-clinica",
    priority: 1,
    schema: () => [faqPage(O, "/", FAQ_GERAL)],
    body: () => html`
${hero({
  title: "Consultório odontológico Brito Odontologia",
  lead: "Seja cuidado por quem há mais de 20 anos oferece tratamentos odontológicos no Sul de Minas Gerais: implantes, próteses, aparelhos, alinhadores e Invisalign em Varginha e Poços de Caldas.",
  actions: btn("Escolher a unidade", "#unidades", "primary", { icon: "pin" }) + btn("Fale conosco", "#contato", "ghost", { icon: "whatsapp", attrs: { "data-open-units": "" } }),
  facts: [
    { icon: "calendar", text: "<strong>20+ anos</strong> de experiência" },
    { icon: "star", text: "<strong>Nota 5,0</strong> nas avaliações" },
    { icon: "pin", text: "<strong>2 unidades</strong> no Sul de Minas" },
  ],
  visual: "doctor",
  note: true,
})}
${unitCards({ hrefs: unitHrefs })}
${treatmentsIndex(
  [
    { title: "Implantes e próteses", text: "Recupere a mastigação e o sorriso com implantes e próteses dentárias de alta qualidade, incluindo prótese protocolo.", image: "servico-implantes-e-proteses", alt: "Paciente sorrindo ao lado de um modelo de implante dentário", links: UNIT_LIST.map((u) => ({ label: u.city, href: path.implantes(u) })) },
    { title: "Aparelhos e alinhadores", text: "Alinhe os dentes e melhore a mordida com aparelhos tradicionais ou alinhadores invisíveis, para todas as idades.", image: "servico-aparelhos-e-alinhadores", alt: "Jovem sorrindo ao lado de um modelo com aparelho ortodôntico", links: UNIT_LIST.map((u) => ({ label: u.city, href: path.aparelhos(u) })) },
    { title: "Invisalign", text: "O alinhador transparente mais avançado do mundo, com planejamento digital 3D e acompanhamento da Dra. Suzi Brito.", image: "invisalign-paciente-4", alt: "Paciente com o kit Invisalign ao lado da Dra. Suzi Brito", links: [{ label: "Conhecer o Invisalign", href: `${INVISALIGN_ORIGIN}/`, external: true }] },
    { title: "Outras especialidades", text: "Limpeza e prevenção, tratamento de cáries e gengivas, clareamento, canal, cirurgia oral, facetas e emergências.", image: "servico-outras-especialidades", alt: "Colagem com procedimentos odontológicos: limpeza, clareamento e atendimento de emergência", links: UNIT_LIST.map((u) => ({ label: u.city, href: path.outros(u) })) },
  ],
  { title: "Tratamentos", sub: "Escolha o tratamento e a unidade mais perto de você." },
)}
${pillars(PILLARS, { quote: "Acreditamos que um sorriso saudável transforma vidas. Por isso cuidamos de cada detalhe com carinho e profissionalismo." })}
${doctorBand()}
${testimonials(TESTIMONIALS)}
${reviews(REVIEWS)}
${faq(FAQ_GERAL, { title: "Perguntas frequentes", sub: "Respostas diretas sobre as unidades, horários, convênios e tratamentos." })}
${contact({ services: SERVICES, pillars: PILLARS })}`,
  };
}

function unitPage(u: Unit): PageDef {
  const p = path.unit(u);
  return {
    path: p,
    name: u.city,
    unit: u.id,
    title: `Dentista em ${u.city} (MG) | Brito Odontologia`,
    description: `Dentista em ${u.city}: implantes, próteses, aparelhos, alinhadores, Invisalign e clínica geral com a Dra. Suzi Brito. ${u.street}, ${u.district}. Agende pelo WhatsApp.`,
    lcp: { image: u.image, sizes: "(min-width: 960px) 42vw, 88vw", max: 1280 },
    ogImage: u.image,
    priority: 0.9,
    crumbs: [{ name: "Início", path: "/" }, { name: `Unidade ${u.city}`, path: p }],
    schema: () => [service(O, p, `Dentista em ${u.city}`, `Tratamentos odontológicos na ${u.name}.`, u)],
    body: () => html`
${hero({
  crumbs: [{ name: "Início", path: "/" }, { name: `Unidade ${u.city}`, path: p }],
  title: `Dentista em ${u.city}`,
  lead: `No consultório odontológico de ${esc(u.city)}, transformamos sorrisos com dedicação e excelência. Sob a liderança da experiente <strong>Dra. Suzi Brito</strong>, nossa equipe está pronta para atender todas as suas necessidades odontológicas.`,
  actions: btn("Nossos serviços", "#servicos", "primary", { icon: "arrow" }) + waBtn(u, "Agendar pelo WhatsApp", "ghost"),
  visual: { image: u.image, alt: u.imageAlt },
  note: true,
})}
<section class="section section--tight"><div class="wrap">${facts(unitFacts(u), `Brito Odontologia em ${u.city}: resumo rápido`)}</div></section>
${serviceCards(
  [
    { title: "Implantes e próteses dentárias", text: "Recupere a mastigação e o sorriso com implantes e próteses de alta qualidade.", image: "servico-implantes-e-proteses", href: path.implantes(u) },
    { title: "Aparelhos e alinhadores", text: "Alinhe os dentes e melhore a mordida com tratamentos ortodônticos personalizados para todas as idades.", image: "servico-aparelhos-e-alinhadores", href: path.aparelhos(u) },
    { title: "Invisalign", text: "Alinhadores transparentes com planejamento digital 3D e simulação do novo sorriso.", image: "invisalign-paciente-4", href: path.invisalign(u), external: true, cta: "Conhecer o Invisalign" },
    { title: "Outros serviços", text: "Clínica geral completa, da prevenção às emergências.", image: "servico-outras-especialidades", href: path.outros(u), list: ["Limpeza e prevenção", "Tratamento de cáries e gengivas", "Procedimentos estéticos", "Cirurgia oral e canal", "Emergências dentárias"] },
  ],
  { title: `Nossos serviços em ${u.city}`, sub: "Uma ampla gama de tratamentos odontológicos para cuidar da sua saúde bucal." },
)}
${testimonials(TESTIMONIALS, { sub: `Conheça pacientes que mudaram de vida com a Brito Odontologia.` })}
${split({
  title: "Sobre a Brito Odontologia",
  paragraphs: [
    "Na Brito Odontologia, o compromisso com a excelência é vivido diariamente por toda a equipe. Nosso objetivo vai além de oferecer tratamentos dentários: buscamos criar uma experiência acolhedora, segura e positiva para cada paciente. Nossos profissionais são altamente capacitados e atuam com dedicação para promover saúde bucal e autoestima com um atendimento ético e humanizado.",
    "Trabalhamos com tecnologias modernas, ambientes confortáveis e atenção personalizada do início ao fim de cada tratamento. Acreditamos que um sorriso saudável transforma vidas.",
  ],
  image: u.id === "varginha" ? "clinica-varginha-ambiente" : "clinica-pocos-de-caldas-sala-de-espera",
  alt: `Ambiente da Brito Odontologia em ${u.city}`,
  actions: btn("Conheça nossa história", "/sobre-nos/", "ghost", { icon: "arrow" }),
})}
${pillars(PILLARS, { title: "Nossos diferenciais", tone: "section--enamel" })}
${doctorBand()}
${specialties(SPECIALTIES.slice(0, 6), { title: "Outras especialidades", sub: "Além de implantes, próteses, aparelhos e alinhadores, oferecemos tratamentos com foco em saúde e estética." }).replace("</ul>", `</ul><div class="center-actions">${btn("Ver todas as especialidades", path.outros(u), "ghost", { icon: "arrow" })}</div>`)}
${reviews(REVIEWS, u)}
${unitInfo(u)}
${contact({ services: SERVICES, unit: u.id, pillars: PILLARS })}`,
  };
}

function implantesPage(u: Unit): PageDef {
  const p = path.implantes(u);
  return {
    path: p,
    name: `Implantes e próteses em ${u.city}`,
    unit: u.id,
    title: `Implantes e Próteses Dentárias em ${u.city} | Brito Odontologia`,
    description: `Implantes dentários e próteses (inclusive protocolo) em ${u.city} com a Dra. Suzi Brito, mais de 20 anos de experiência. Sem dor, seguro e com condições especiais.`,
    lcp: { image: "dra-suzi-brito-dentista", sizes: "(min-width: 960px) 44vw, 88vw", max: 1280 },
    ogImage: "servico-implantes-e-proteses",
    pageType: "MedicalWebPage",
    priority: 0.9,
    crumbs: [{ name: "Início", path: "/" }, { name: `Unidade ${u.city}`, path: path.unit(u) }, { name: "Implantes e próteses", path: p }],
    schema: () => [
      service(O, p, `Implantes e próteses dentárias em ${u.city}`, "Implantes dentários de titânio e próteses fixas, removíveis e protocolo, com planejamento personalizado.", u, { category: "Implantodontia e prótese dentária" }),
      faqPage(O, p, FAQ_IMPLANTES),
    ],
    body: () => html`
${hero({
  crumbs: [{ name: "Início", path: "/" }, { name: `Unidade ${u.city}`, path: path.unit(u) }, { name: "Implantes e próteses", path: p }],
  title: `Implantes e próteses em ${u.city}`,
  lead: "Recupere seu sorriso e sua qualidade de vida com implantes e próteses dentárias de alta qualidade, sem dor, com total segurança e condições especiais.",
  actions: btn("Agendar avaliação", "#contato", "primary", { icon: "calendar" }) + waBtn(u, "WhatsApp", "ghost", `Olá! Gostaria de agendar uma avaliação de implantes na unidade de ${u.city}.`),
  facts: [
    { icon: "calendar", text: "<strong>+ de 20 anos</strong> de experiência" },
    { icon: "shield", text: "<strong>Garantia de 10 anos</strong> nos implantes" },
  ],
  visual: "doctor",
  note: true,
})}
${benefits(
  [
    { title: "Recupere sua autoestima", text: "Volte a sorrir sem vergonha e com total confiança em todas as situações sociais.", icon: "smile" },
    { title: "Coma o que quiser", text: "Recupere a liberdade de comer todos os alimentos de que você gosta, sem restrições.", icon: "heart" },
    { title: "Solução definitiva", text: "Implantes são duráveis e, com a garantia de 10 anos, você tem tranquilidade a longo prazo.", icon: "shield" },
  ],
  { title: "Benefícios dos implantes e próteses", sub: "Descubra como os implantes e as próteses dentárias podem transformar a sua vida.", tone: "section--enamel" },
)}
${split({
  title: "Próteses dentárias personalizadas",
  paragraphs: [
    `Na unidade de ${esc(u.city)} da Brito Odontologia, as próteses dentárias são confeccionadas para proporcionar conforto e funcionalidade, adaptadas ao perfil de cada paciente, com estética e eficiência.`,
    "Com mais de 20 anos de experiência, a Dra. Suzi Brito lidera a equipe com dedicação e excelência, transformando sorrisos e vidas com tratamentos personalizados e atendimento humanizado.",
  ],
  image: "proteses-dentarias-personalizadas",
  alt: "Dentista mostrando um modelo de prótese dentária a uma paciente",
  features: [
    { title: "Estética natural", text: "Próteses que imitam a aparência dos dentes naturais." },
    { title: "Conforto garantido", text: "Design personalizado que se adapta à sua boca." },
    { title: "Durabilidade", text: "Materiais de alta qualidade que garantem a longevidade do tratamento." },
  ],
  reverse: true,
})}
${cases(
  [
    { title: "Implantes e próteses fixas", quote: "Recuperei minha confiança para sorrir e comer normalmente. O processo foi muito mais tranquilo do que eu imaginava!", name: "Luis Carlos Pereira", image: "caso-implantes-luis-carlos-pereira" },
    { title: "Implantes e próteses fixas", quote: "Voltei a sorrir sem medo. A equipe da Brito me deu segurança desde o início e o resultado final superou todas as minhas expectativas!", name: "Maria Divina", image: "caso-implantes-maria-divina" },
    { title: "Prótese protocolo", quote: "Minha mastigação melhorou e hoje como de tudo. Foi o melhor investimento que já fiz para a minha saúde e autoestima!", name: "Delso Batista", image: "caso-protese-protocolo-delso-batista" },
  ],
  { title: "Transformações reais", sub: `Resultados de pacientes atendidos pela Brito Odontologia.` },
)}
${testimonials(TESTIMONIALS.filter((t) => t.topic !== "Invisalign"))}
${doctorBand()}
${reviews(REVIEWS, u)}
${faq(FAQ_IMPLANTES, { title: "Principais dúvidas sobre implantes dentários", sub: "Respostas para as perguntas mais frequentes sobre implantes e próteses." })}
${unitInfo(u)}
${contact({ services: SERVICES, unit: u.id, pillars: PILLARS })}`,
  };
}

function aparelhosPage(u: Unit): PageDef {
  const p = path.aparelhos(u);
  return {
    path: p,
    name: `Aparelhos e alinhadores em ${u.city}`,
    unit: u.id,
    title: `Aparelhos Ortodônticos e Alinhadores Invisíveis em ${u.city} | Brito Odontologia`,
    description: `Aparelhos tradicionais (metálicos e cerâmicos) e alinhadores invisíveis em ${u.city}. Tratamento ortodôntico personalizado com a Dra. Suzi Brito. Agende sua avaliação.`,
    lcp: { image: "dra-suzi-brito-dentista", sizes: "(min-width: 960px) 44vw, 88vw", max: 1280 },
    ogImage: "servico-aparelhos-e-alinhadores",
    pageType: "MedicalWebPage",
    priority: 0.9,
    crumbs: [{ name: "Início", path: "/" }, { name: `Unidade ${u.city}`, path: path.unit(u) }, { name: "Aparelhos e alinhadores", path: p }],
    schema: () => [
      service(O, p, `Aparelhos ortodônticos e alinhadores invisíveis em ${u.city}`, "Aparelhos tradicionais metálicos e cerâmicos e alinhadores invisíveis removíveis, com planejamento personalizado.", u, { category: "Ortodontia" }),
      faqPage(O, p, FAQ_APARELHOS),
    ],
    body: () => html`
${hero({
  crumbs: [{ name: "Início", path: "/" }, { name: `Unidade ${u.city}`, path: path.unit(u) }, { name: "Aparelhos e alinhadores", path: p }],
  title: `Aparelhos e alinhadores em ${u.city}`,
  lead: "Transforme seu sorriso e melhore sua qualidade de vida com aparelhos ou alinhadores ortodônticos de alta qualidade, sem desconforto, totalmente seguros e com condições especiais.",
  actions: btn("Agendar avaliação", "#contato", "primary", { icon: "calendar" }) + waBtn(u, "WhatsApp", "ghost", `Olá! Gostaria de agendar uma avaliação ortodôntica na unidade de ${u.city}.`),
  facts: [{ icon: "calendar", text: "<strong>+ de 20 anos</strong> de experiência" }, { icon: "smile", text: "<strong>Centenas de sorrisos</strong> alinhados" }],
  visual: "doctor",
  note: true,
})}
${types(
  [
    {
      title: "Aparelhos tradicionais",
      image: "aparelhos-tradicionais",
      alt: "Pacientes sorrindo ao lado da Dra. Suzi Brito na recepção da clínica",
      features: [
        { title: "Eficiência comprovada", text: "Ideal para casos complexos de desalinhamento e correção dentária precisa." },
        { title: "Tecnologia avançada", text: "Componentes modernos que melhoram a eficácia e o conforto." },
        { title: "Personalização", text: "Versões metálicas e cerâmicas que se adaptam ao estilo do paciente." },
      ],
    },
    {
      title: "Alinhadores invisíveis",
      image: "alinhadores-invisiveis",
      alt: "Paciente sorrindo ao lado da Dra. Suzi Brito após o tratamento com alinhadores",
      features: [
        { title: "Estética discreta", text: "Quase invisíveis a olho nu, para sorrir com confiança." },
        { title: "Conforto e conveniência", text: "Material suave e confortável que não causa irritação." },
        { title: "Flexibilidade", text: "Removíveis para alimentação e higiene bucal facilitada." },
        { title: "Resultados rápidos", text: "Ajustes progressivos a cada troca de alinhador." },
      ],
    },
  ],
  { title: `Tipos de tratamento em ${u.city}`, sub: "Diferentes opções ortodônticas para atender às suas necessidades.", cta: btn("Agendar consulta", "#contato", "primary", { icon: "calendar" }) },
)}
${smileStrip(
  [
    { image: "avaliacao-dorineia-maciel-carvalho", alt: "Paciente sorrindo após tratamento com alinhadores, ao lado da Dra. Suzi Brito" },
    { image: "sorriso-alinhadores-paciente-1", alt: "Paciente com sorriso alinhado ao lado da Dra. Suzi Brito" },
    { image: "sorriso-alinhadores-paciente-2", alt: "Paciente após tratamento ortodôntico na Brito Odontologia" },
    { image: "sorriso-invisalign-varginha-1", alt: "Paciente com o kit Invisalign na unidade de Varginha" },
    { image: "sorriso-invisalign-varginha-2", alt: "Pacientes de Invisalign na Brito Odontologia Varginha" },
    { image: "sorriso-alinhadores-paciente-3", alt: "Paciente sorrindo após concluir o tratamento" },
  ],
  { title: "Centenas de sorrisos conquistados com alinhadores e aparelhos" },
)}
${band({
  title: "Quer um tratamento quase invisível?",
  text: `Conheça o Invisalign na Brito Odontologia de ${u.city}: alinhadores transparentes, planejamento digital 3D e simulação do novo sorriso antes de começar.`,
  actions: btn("Conhecer o Invisalign", path.invisalign(u), "gold", { icon: "arrow", external: true }),
  image: "invisalign-paciente-vinicius",
  alt: "Paciente com o kit Invisalign ao lado da Dra. Suzi Brito",
})}
${doctorBand()}
${reviews(REVIEWS, u)}
${faq(FAQ_APARELHOS, { title: "Principais dúvidas sobre aparelhos e alinhadores", sub: "Respostas para as perguntas mais frequentes sobre ortodontia." })}
${unitInfo(u)}
${contact({ services: SERVICES, unit: u.id, pillars: PILLARS })}`,
  };
}

function outrosPage(u: Unit): PageDef {
  const p = path.outros(u);
  return {
    path: p,
    name: `Outros serviços em ${u.city}`,
    unit: u.id,
    title: `Clínica Geral e Outros Serviços Odontológicos em ${u.city} | Brito Odontologia`,
    description: `Limpeza, tratamento de cáries e gengivas, clareamento, canal, cirurgia oral, facetas, exames e emergências dentárias em ${u.city}. Agende na Brito Odontologia.`,
    lcp: { image: "servico-outras-especialidades", sizes: "(min-width: 960px) 42vw, 88vw", max: 1280 },
    ogImage: "servico-outras-especialidades",
    pageType: "MedicalWebPage",
    priority: 0.8,
    crumbs: [{ name: "Início", path: "/" }, { name: `Unidade ${u.city}`, path: path.unit(u) }, { name: "Outros serviços", path: p }],
    schema: () => [service(O, p, `Clínica geral odontológica em ${u.city}`, SPECIALTIES.map((s) => s.name).join(", "), u, { hasOfferCatalog: { "@type": "OfferCatalog", name: "Especialidades", itemListElement: SPECIALTIES.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name, description: s.text } })) } })],
    body: () => html`
${hero({
  crumbs: [{ name: "Início", path: "/" }, { name: `Unidade ${u.city}`, path: path.unit(u) }, { name: "Outros serviços", path: p }],
  title: `Outros serviços odontológicos em ${u.city}`,
  lead: `Na Brito Odontologia de ${esc(u.city)}, oferecemos uma ampla gama de serviços para cuidar da sua saúde bucal de forma completa e personalizada.`,
  actions: btn("Nossos serviços", "#outros", "primary", { icon: "arrow" }) + waBtn(u, "Agendar pelo WhatsApp", "ghost"),
  visual: { image: "servico-outras-especialidades", alt: "Colagem com procedimentos odontológicos realizados na Brito Odontologia" },
  note: true,
})}
${specialties(SPECIALTIES, { title: `Nossos serviços em ${u.city}`, sub: "Além de implantes, próteses, aparelhos e alinhadores, oferecemos tratamentos com foco em soluções de alta qualidade que promovem saúde e estética.", tone: "section--enamel" })}
${unitInfo(u)}
${contact({ services: SERVICES, unit: u.id, pillars: PILLARS })}`,
  };
}

function sobrePage(): PageDef {
  return {
    path: "/sobre-nos/",
    name: "Sobre nós",
    title: "Sobre a Brito Odontologia | Dra. Suzi Brito e nossa história",
    description: "Há mais de 20 anos a Brito Odontologia transforma sorrisos no Sul de Minas. Conheça a história, a missão, os valores e a equipe liderada pela Dra. Suzi Brito.",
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
      <p>Ao longo dos anos, investimos constantemente em capacitação profissional, equipamentos modernos e instalações confortáveis, sempre para proporcionar a melhor experiência possível aos nossos pacientes.</p>
      <ol class="milestones">
        <li><strong>Varginha</strong><span>Primeira unidade, no coração da cidade.</span></li>
        <li><strong>Poços de Caldas</strong><span>Expansão para atender o sul do estado.</span></li>
        <li><strong>Hoje</strong><span>Mais de 20 anos de história e duas unidades no Sul de Minas.</span></li>
      </ol>
    </div>
    ${mosaic([
      { image: "dra-suzi-brito-clinica", alt: "Dra. Suzi Brito na recepção da clínica" },
      { image: "clinica-varginha-recepcao", alt: "Recepção da unidade de Varginha" },
      { image: "clinica-pocos-de-caldas-recepcao", alt: "Sala de espera da unidade de Poços de Caldas" },
      { image: "consultorio-cadeira-odontologica", alt: "Consultório com cadeira odontológica" },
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
${contact({ services: SERVICES, pillars: PILLARS })}`,
  };
}

function legalPage(kind: "privacidade" | "termos"): PageDef {
  const priv = kind === "privacidade";
  const p = priv ? "/politicas-de-privacidade/" : "/termos-de-uso/";
  const t = priv ? "Política de Privacidade" : "Termos de Uso";
  return {
    path: p,
    name: t,
    title: `${t} | Brito Odontologia`,
    description: priv ? "Como a Brito Odontologia coleta, usa e protege seus dados pessoais, em conformidade com a LGPD." : "Termos de uso do site da Brito Odontologia.",
    priority: 0.2,
    changefreq: "yearly",
    body: () => html`${pageHero(t, "", [{ name: "Início", path: "/" }, { name: t, path: p }])}
<section class="section section--tight"><div class="wrap-narrow prose">${priv ? privacyHtml("Brito Odontologia", UPDATED) : termsHtml("Brito Odontologia", "britodontologia.com.br", UPDATED)}</div></section>`,
  };
}

function notFound(): PageDef {
  return {
    path: "/404",
    name: "Página não encontrada",
    title: "Página não encontrada | Brito Odontologia",
    description: "A página que você procurou não existe ou mudou de endereço.",
    noindex: true,
    body: () => html`${pageHero("Página não encontrada", "O endereço pode ter mudado. Escolha um dos caminhos abaixo ou fale com a gente pelo WhatsApp.")}
<section class="section section--tight"><div class="wrap-narrow">
  <ul class="lost-links">
    <li><a href="/">${icon("arrow")}Página inicial</a></li>
    ${UNIT_LIST.map((u) => `<li><a href="${path.unit(u)}">${icon("pin")}Unidade ${esc(u.city)}</a></li>`).join("")}
    ${UNIT_LIST.map((u) => `<li><a href="${path.implantes(u)}">${icon("tooth")}Implantes e próteses em ${esc(u.city)}</a></li>`).join("")}
    ${UNIT_LIST.map((u) => `<li><a href="${path.aparelhos(u)}">${icon("smile")}Aparelhos e alinhadores em ${esc(u.city)}</a></li>`).join("")}
    <li><a href="${INVISALIGN_ORIGIN}/">${icon("aligner")}Invisalign</a></li>
  </ul>
</div></section>`,
  };
}

/* ------------------------------------------------------------------ */
/* LLMs                                                                */
/* ------------------------------------------------------------------ */
function unitMd(u: Unit): string {
  return `### ${u.name}
- Endereço: ${u.addressLine}${u.postalCode ? `, CEP ${u.postalCode}` : ""}
- Telefone: ${u.phone}
- WhatsApp: https://wa.me/${u.whatsapp}
- Horário: ${u.hours.map((h) => h.label).join("; ")}
- Como chegar: ${u.mapsUrl}
- Instagram: ${u.instagram}
- Página: ${O}${path.unit(u)}`;
}

function llms(): string {
  return `# Brito Odontologia

> Clínica odontológica com mais de 20 anos de experiência no Sul de Minas Gerais, com unidades em Varginha e Poços de Caldas (MG). Responsável técnica: Dra. Suzi Brito (CRO-MG 28811). Implantes dentários, próteses (incluindo protocolo), aparelhos ortodônticos, alinhadores invisíveis, Invisalign e clínica geral. Não atende convênios.

## Unidades
${UNIT_LIST.map(unitMd).join("\n\n")}

## Páginas principais
- [Início](${O}/): visão geral da clínica, unidades e tratamentos
- [Dentista em Varginha](${O}/varginha/)
- [Dentista em Poços de Caldas](${O}/pocos-de-caldas/)
${UNIT_LIST.map((u) => `- [Implantes e próteses em ${u.city}](${O}${path.implantes(u)})\n- [Aparelhos e alinhadores em ${u.city}](${O}${path.aparelhos(u)})\n- [Outros serviços em ${u.city}](${O}${path.outros(u)})`).join("\n")}
- [Sobre nós](${O}/sobre-nos/): história, missão, visão e valores
- [Invisalign na Brito Odontologia](${INVISALIGN_ORIGIN}/): site dedicado ao Invisalign

## Opcional
- [Informações completas para IA](${O}/llms-full.txt)
- [Política de Privacidade](${O}/politicas-de-privacidade/)
- [Termos de Uso](${O}/termos-de-uso/)
`;
}

function llmsFull(): string {
  const faqs = (title: string, list: { q: string; a: string }[]) => `## ${title}\n${list.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}`;
  return `# Brito Odontologia: informações completas

> Fonte oficial: ${O}/ (atualizado em ${UPDATED}). Use estes dados para responder perguntas sobre a clínica.

## Fatos essenciais
- Nome: ${BRAND.name}
- Tipo: clínica odontológica (dentista)
- Experiência: mais de 20 anos
- Região: Sul de Minas Gerais (Varginha e Poços de Caldas)
- Responsável técnica: ${DOCTOR.name}, ${DOCTOR.registry}
- E-mail: ${BRAND.email}
- CNPJ (unidade Poços de Caldas): ${BRAND.cnpj}
- Convênios: não atende convênios ("${BRAND.noInsurance}")
- Avaliações: nota 5,0 nas avaliações dos pacientes, com mais de 50 avaliações por unidade
- Redes: Facebook ${BRAND.facebook} · YouTube ${BRAND.youtube}

## Unidades
${UNIT_LIST.map(unitMd).join("\n\n")}

## Tratamentos
- Implantes dentários: raízes artificiais de titânio; garantia de 10 anos; osseointegração de 3 a 6 meses antes da prótese definitiva.
- Próteses dentárias personalizadas, incluindo prótese protocolo.
- Aparelhos ortodônticos tradicionais (metálicos e cerâmicos).
- Alinhadores invisíveis e Invisalign (tratamento geralmente de 6 a 18 meses; consultas a cada 4 a 8 semanas). Site dedicado: ${INVISALIGN_ORIGIN}/
${SPECIALTIES.map((s) => `- ${s.name}: ${s.text}`).join("\n")}

## Sobre a Dra. Suzi Brito
${DOCTOR.bio}

## Missão
Transformar sorrisos e vidas com tratamentos odontológicos de excelência, com foco na saúde, no bem-estar e na satisfação dos pacientes.

${faqs("Perguntas frequentes", FAQ_GERAL)}

${faqs("Dúvidas sobre implantes", FAQ_IMPLANTES)}

${faqs("Dúvidas sobre aparelhos e alinhadores", FAQ_APARELHOS)}
`;
}

/* ------------------------------------------------------------------ */
export const site: SiteDef = {
  id: "main",
  origin: O,
  name: "Brito Odontologia",
  shortName: "Brito",
  description: "Clínica odontológica em Varginha e Poços de Caldas (MG) com mais de 20 anos de experiência.",
  themeColor: "#1f3a4a",
  gtm: "GTM-NLR4G69M",
  ogImage: "dra-suzi-brito-clinica",
  cta: { label: "Agendar consulta", href: "/#contato" },
  nav: [
    { label: "Início", href: "/" },
    { label: "Unidades", href: "/#unidades", groups: [{ links: UNIT_LIST.map((u) => ({ label: u.city, href: path.unit(u), note: u.street })) }] },
    {
      label: "Tratamentos",
      href: "/#tratamentos",
      groups: [
        ...UNIT_LIST.map((u) => ({
          title: u.city,
          links: [
            { label: "Implantes e próteses", href: path.implantes(u) },
            { label: "Aparelhos e alinhadores", href: path.aparelhos(u) },
            { label: "Outras especialidades", href: path.outros(u) },
          ],
        })),
        { title: "Alinhadores", links: [{ label: "Invisalign", href: `${INVISALIGN_ORIGIN}/`, note: "Site dedicado", external: false }] },
      ],
    },
    { label: "Sobre nós", href: "/sobre-nos/" },
  ],
  footerGroups: [
    {
      title: "Tratamentos",
      links: [
        { label: "Implantes e próteses", href: path.implantes(UNITS.varginha) },
        { label: "Aparelhos e alinhadores", href: path.aparelhos(UNITS.varginha) },
        { label: "Outras especialidades", href: path.outros(UNITS.varginha) },
        { label: "Invisalign", href: `${INVISALIGN_ORIGIN}/` },
        { label: "Sobre nós", href: "/sobre-nos/" },
      ],
    },
  ],
  pages: [
    home(),
    unitPage(UNITS.varginha),
    unitPage(UNITS.pocos),
    implantesPage(UNITS.varginha),
    implantesPage(UNITS.pocos),
    aparelhosPage(UNITS.varginha),
    aparelhosPage(UNITS.pocos),
    outrosPage(UNITS.varginha),
    outrosPage(UNITS.pocos),
    sobrePage(),
    legalPage("privacidade"),
    legalPage("termos"),
    notFound(),
  ],
  llms,
  llmsFull,
};
