/**
 * Dados institucionais (NAP) da Brito Odontologia.
 * Fonte: sites originais britodontologia.com.br e invisalign.britodontologia.com.br.
 * Corrija aqui e todas as páginas, schemas, sitemap e llms.txt são atualizados no build.
 */

export type UnitId = "varginha" | "pocos";

export interface Unit {
  id: UnitId;
  name: string;
  city: string;
  citySlug: string;
  state: "MG";
  street: string;
  complement: string;
  district: string;
  postalCode?: string;
  addressLine: string;
  phone: string;
  phoneHref: string;
  whatsapp: string;
  mapsUrl: string;
  mapsEmbed: string;
  geo: { lat: number; lng: number };
  instagram: string;
  hours: { label: string; days: string[]; opens: string; closes: string }[];
  image: string;
  imageAlt: string;
}

export const MAIN_ORIGIN = "https://britodontologia.com.br";
export const INVISALIGN_ORIGIN = "https://invisalign.britodontologia.com.br";

export const BRAND = {
  name: "Brito Odontologia",
  legalName: "Brito Odontologia",
  email: "contato@britodontologia.com.br",
  cnpj: "33.236.558/0001-20",
  cnpjUnit: "Poços de Caldas",
  foundedNote: "mais de 20 anos",
  facebook: "https://www.facebook.com/britoodontologia.mg/",
  youtube: "https://www.youtube.com/@britoodontologiapocos",
  noInsurance: "Para manter o nível de qualidade no atendimento, não aceitamos convênio.",
  ratingNote: "Nota 5,0 nas avaliações dos pacientes, com mais de 50 avaliações em cada unidade.",
};

export const DOCTOR = {
  name: "Dra. Suzi Brito",
  fullName: "Suzi Brito",
  cro: "CRO-MG 28811",
  croNumber: "28811",
  registry: "CRO-MG: 28811 / CRO-CL 28811 / MG-EPAO-9070",
  role: "Cirurgiã-dentista e responsável técnica",
  years: "20+",
  bio: "Com mais de 20 anos de experiência, a Dra. Suzi Brito lidera nossa equipe com dedicação e excelência, transformando sorrisos e vidas através de tratamentos personalizados e atendimento humanizado.",
};

const HOURS: Unit["hours"] = [
  { label: "Segunda a sexta: 8h às 18h", days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "18:00" },
  { label: "Sábado: 8h às 12h", days: ["Saturday"], opens: "08:00", closes: "12:00" },
];

export const UNITS: Record<UnitId, Unit> = {
  varginha: {
    id: "varginha",
    name: "Brito Odontologia Varginha",
    city: "Varginha",
    citySlug: "varginha",
    state: "MG",
    street: "Rua Santa Cruz, 739",
    complement: "Térreo, Ed. Centro Médico Marcos Frota II",
    district: "Centro",
    postalCode: "37002-090",
    addressLine: "Rua Santa Cruz, 739, Térreo, Ed. Centro Médico Marcos Frota II, Centro, Varginha (MG)",
    phone: "(35) 3212-3461",
    phoneHref: "tel:+553532123461",
    whatsapp: "553588718421",
    mapsUrl: "https://maps.app.goo.gl/guSDiMma2JXtWeEBA",
    mapsEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3710.77784355577!2d-45.4389256!3d-21.555540300000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ca934b009995e7%3A0xf215e47eca3f7e2c!2sBrito%20Odontologia%20Varginha!5e0!3m2!1spt-BR!2sbr!4v1749069681360!5m2!1spt-BR!2sbr",
    geo: { lat: -21.5555403, lng: -45.4389256 },
    instagram: "https://www.instagram.com/brito.odontologia.varginha/",
    hours: HOURS,
    image: "clinica-varginha-recepcao",
    imageAlt: "Recepção da Brito Odontologia em Varginha, com o logotipo dourado na parede",
  },
  pocos: {
    id: "pocos",
    name: "Brito Odontologia Poços de Caldas",
    city: "Poços de Caldas",
    citySlug: "pocos-de-caldas",
    state: "MG",
    street: "Rua Prefeito Chagas, 239",
    complement: "Sala 21",
    district: "Centro",
    addressLine: "Rua Prefeito Chagas, 239, sala 21, Centro, Poços de Caldas (MG)",
    phone: "(35) 3721-8416",
    phoneHref: "tel:+553537218416",
    whatsapp: "553597562939",
    mapsUrl: "https://maps.app.goo.gl/ssNSUiEtZd7AS8oY9",
    mapsEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3704.7934662019293!2d-46.5656035!3d-21.788252999999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94c9dce8bf92a7f5%3A0x43632e8d598c6908!2sBrito%20Odontologia%20%7C%20Implante%20Dent%C3%A1rio%20%7C%20Invisalign%20%7C%20Centro%20%7C%20Po%C3%A7os%20de%20Caldas%20-%20MG!5e0!3m2!1spt-BR!2sbr!4v1749137888037!5m2!1spt-BR!2sbr",
    geo: { lat: -21.788253, lng: -46.5656035 },
    instagram: "https://www.instagram.com/britoodontologiapocos/",
    hours: HOURS,
    image: "clinica-pocos-de-caldas-recepcao",
    imageAlt: "Sala de espera da Brito Odontologia em Poços de Caldas, com sofás e parede com o logotipo",
  },
};

export const UNIT_LIST: Unit[] = [UNITS.varginha, UNITS.pocos];

export function waLink(unit: Unit, text?: string): string {
  const msg = text ?? `Olá! Gostaria de agendar uma consulta na unidade de ${unit.city}.`;
  return `https://wa.me/${unit.whatsapp}?text=${encodeURIComponent(msg)}`;
}
