import type { UnitId, Unit } from "../data/business.ts";
import type { Crumb } from "./components.ts";

export interface NavLeaf {
  label: string;
  href: string;
  external?: boolean;
  note?: string;
}
export interface NavItem extends NavLeaf {
  groups?: { title?: string; links: NavLeaf[] }[];
}

export interface PageDef {
  /** URL path with trailing slash, e.g. "/varginha/". 404 uses "/404". */
  path: string;
  title: string;
  description: string;
  body: () => string;
  /** Short name used in breadcrumbs / sitemap. */
  name: string;
  crumbs?: Crumb[];
  ogImage?: string;
  lcp?: { image: string; sizes: string; max?: number };
  schema?: () => Record<string, unknown>[];
  pageType?: "WebPage" | "AboutPage" | "ContactPage" | "MedicalWebPage" | "CollectionPage";
  unit?: UnitId;
  priority?: number;
  changefreq?: "weekly" | "monthly" | "yearly";
  noindex?: boolean;
}

/** URLs with content hashes, filled by the build before pages render (e.g. 3D module, models). */
export const ASSETS: Record<string, string> = {};

export interface SiteDef {
  id: "main" | "invisalign";
  origin: string;
  name: string;
  shortName: string;
  description: string;
  themeColor: string;
  gtm?: string;
  nav: NavItem[];
  cta: { label: string; href: string };
  footerGroups: { title: string; links: NavLeaf[] }[];
  ogImage: string;
  pages: PageDef[];
  llms: () => string;
  llmsFull: () => string;
  /** Default WhatsApp message per unit. */
  waText?: (u: Unit) => string;
  /** Font files to preload (paths under /fonts/). Defaults to Marcellus + Montserrat. */
  fonts?: string[];
}
