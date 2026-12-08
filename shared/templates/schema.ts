/** JSON-LD builders (schema.org) for SEO / AEO / GEO. */
import { BRAND, DOCTOR, MAIN_ORIGIN, UNITS, UNIT_LIST, type Unit } from "../data/business.ts";
import { imgUrl } from "./images.ts";
import type { Faq } from "../data/content.ts";
import type { Crumb } from "./components.ts";

let ORIGIN = MAIN_ORIGIN;
let unitPath = (u: Unit) => `/${u.citySlug}/`;
/** Points every entity id, url and image at the site being built, so each site's JSON-LD stays self-contained. */
export function setSchemaOrigin(origin: string, path: (u: Unit) => string): void {
  ORIGIN = origin;
  unitPath = path;
}
export const orgId = () => `${ORIGIN}/#organization`;
export const personId = () => `${ORIGIN}/#dra-suzi-brito`;
export const unitId = (u: Unit) => `${ORIGIN}${unitPath(u)}#dentist`;

type J = Record<string, unknown>;

export function organization(): J {
  return {
    "@type": ["MedicalOrganization", "Organization"],
    "@id": orgId(),
    name: BRAND.name,
    url: `${ORIGIN}/`,
    logo: { "@type": "ImageObject", url: `${ORIGIN}${imgUrl("brito-odontologia-logo", 693)}`, width: 693, height: 693 },
    email: BRAND.email,
    description:
      "Clínica odontológica com mais de 20 anos de experiência no Sul de Minas Gerais, com unidades em Varginha e Poços de Caldas. Implantes, próteses, aparelhos, alinhadores invisíveis, Invisalign e clínica geral.",
    medicalSpecialty: "Dentistry",
    founder: { "@id": personId() },
    subOrganization: UNIT_LIST.map((u) => ({ "@id": unitId(u) })),
    sameAs: [BRAND.facebook, BRAND.youtube, UNITS.varginha.instagram, UNITS.pocos.instagram],
    areaServed: [
      { "@type": "City", name: "Varginha" },
      { "@type": "City", name: "Poços de Caldas" },
      { "@type": "State", name: "Minas Gerais" },
    ],
    knowsAbout: ["Implantes dentários", "Próteses dentárias", "Prótese protocolo", "Ortodontia", "Alinhadores invisíveis", "Invisalign", "Clareamento dental", "Facetas e lentes de contato", "Tratamento de canal", "Cirurgia oral"],
  };
}

export function person(): J {
  return {
    "@type": "Person",
    "@id": personId(),
    name: "Suzi Brito",
    honorificPrefix: "Dra.",
    jobTitle: "Cirurgiã-dentista, responsável técnica",
    worksFor: { "@id": orgId() },
    image: `${ORIGIN}${imgUrl("dra-suzi-brito-clinica", 1012)}`,
    identifier: { "@type": "PropertyValue", propertyID: "CRO-MG", value: DOCTOR.croNumber },
    knowsLanguage: "pt-BR",
  };
}

export function dentist(u: Unit): J {
  return {
    "@type": "Dentist",
    "@id": unitId(u),
    name: u.name,
    url: `${ORIGIN}${unitPath(u)}`,
    image: `${ORIGIN}${imgUrl(u.image, 1280)}`,
    telephone: u.phone.replace(/\D/g, "").replace(/^(\d{2})(\d{4})(\d{4})$/, "+55 $1 $2-$3"),
    email: BRAND.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${u.street}, ${u.complement}`,
      addressLocality: u.city,
      addressRegion: "MG",
      ...(u.postalCode ? { postalCode: u.postalCode } : {}),
      addressCountry: "BR",
    },
    geo: { "@type": "GeoCoordinates", latitude: u.geo.lat, longitude: u.geo.lng },
    hasMap: u.mapsUrl,
    openingHoursSpecification: u.hours.map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.days, opens: h.opens, closes: h.closes })),
    parentOrganization: { "@id": orgId() },
    employee: { "@id": personId() },
    sameAs: [u.instagram, BRAND.facebook],
    areaServed: { "@type": "City", name: u.city },
    medicalSpecialty: "Dentistry",
    isAcceptingNewPatients: true,
    currenciesAccepted: "BRL",
    availableService: ["Implantes dentários", "Próteses dentárias", "Aparelhos ortodônticos", "Alinhadores invisíveis", "Invisalign", "Limpeza e prevenção", "Clareamento dental", "Tratamento de canal", "Cirurgia oral", "Facetas e lentes de contato", "Emergências dentárias"].map((n) => ({ "@type": "MedicalProcedure", name: n })),
  };
}

export function website(origin: string, name: string): J {
  return { "@type": "WebSite", "@id": `${origin}/#website`, url: `${origin}/`, name, inLanguage: "pt-BR", publisher: { "@id": orgId() } };
}

export function breadcrumbList(origin: string, crumbs: Crumb[]): J {
  return {
    "@type": "BreadcrumbList",
    "@id": `${origin}${crumbs[crumbs.length - 1]!.path}#breadcrumb`,
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${origin}${c.path}` })),
  };
}

export function faqPage(origin: string, path: string, items: Faq[]): J {
  return {
    "@type": "FAQPage",
    "@id": `${origin}${path}#faq`,
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function service(origin: string, path: string, name: string, description: string, u?: Unit, extra: J = {}): J {
  return {
    "@type": "Service",
    "@id": `${origin}${path}#service`,
    name,
    description,
    serviceType: name,
    provider: u ? { "@id": unitId(u) } : { "@id": orgId() },
    areaServed: u ? { "@type": "City", name: u.city } : UNIT_LIST.map((x) => ({ "@type": "City", name: x.city })),
    url: `${origin}${path}`,
    ...extra,
  };
}
