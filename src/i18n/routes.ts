import { locales, type Locale } from './config';

/**
 * Single source of truth for localized URL slugs.
 * Every page exists in every locale; equivalence between languages is the key.
 */
export const pageSlugs = {
  home: { en: '', es: '', pt: '' },
  about: { en: 'about', es: 'nosotros', pt: 'sobre' },
  services: { en: 'services', es: 'servicios', pt: 'servicos' },
  approach: { en: 'approach', es: 'metodologia', pt: 'metodologia' },
  solutions: { en: 'solutions', es: 'soluciones', pt: 'solucoes' },
  insights: { en: 'insights', es: 'articulos', pt: 'artigos' },
  contact: { en: 'contact', es: 'contacto', pt: 'contato' },
  privacy: { en: 'privacy', es: 'privacidad', pt: 'privacidade' },
  terms: { en: 'terms', es: 'terminos', pt: 'termos' },
  thankYou: { en: 'thank-you', es: 'gracias', pt: 'obrigado' },
  notFound: { en: '404', es: '404', pt: '404' },
} as const satisfies Record<string, Record<Locale, string>>;

export type PageKey = keyof typeof pageSlugs;

/** Pages that must not be indexed nor listed in the sitemap. */
export const noindexPages: readonly PageKey[] = ['thankYou', 'notFound'];

export const serviceIds = [
  'consulting',
  'software',
  'automation',
  'ai',
  'data',
  'integration',
] as const;
export type ServiceId = (typeof serviceIds)[number];

export const serviceSlugs = {
  consulting: {
    en: 'business-consulting',
    es: 'consultoria-empresarial',
    pt: 'consultoria-empresarial',
  },
  software: { en: 'custom-software', es: 'software-a-medida', pt: 'software-customizado' },
  automation: { en: 'business-automation', es: 'automatizacion', pt: 'automacao-empresarial' },
  ai: {
    en: 'artificial-intelligence',
    es: 'inteligencia-artificial',
    pt: 'inteligencia-artificial',
  },
  data: { en: 'data-analytics', es: 'analisis-de-datos', pt: 'analise-de-dados' },
  integration: {
    en: 'systems-integration',
    es: 'integracion-de-sistemas',
    pt: 'integracao-de-sistemas',
  },
} as const satisfies Record<ServiceId, Record<Locale, string>>;

/** Joins segments into a root-relative URL with a trailing slash. */
function toPath(locale: Locale, ...segments: string[]): string {
  const rest = segments.filter(Boolean).join('/');
  return rest ? `/${locale}/${rest}/` : `/${locale}/`;
}

export function pagePath(locale: Locale, key: PageKey): string {
  return toPath(locale, pageSlugs[key][locale]);
}

export function servicePath(locale: Locale, id: ServiceId): string {
  return toPath(locale, pageSlugs.services[locale], serviceSlugs[id][locale]);
}

export function articlePath(locale: Locale, slug: string): string {
  return toPath(locale, pageSlugs.insights[locale], slug);
}

export type Alternates = Record<Locale, string>;

export function pageAlternates(key: PageKey): Alternates {
  return Object.fromEntries(locales.map((l) => [l, pagePath(l, key)])) as Alternates;
}

export function serviceAlternates(id: ServiceId): Alternates {
  return Object.fromEntries(locales.map((l) => [l, servicePath(l, id)])) as Alternates;
}
