/**
 * Locale configuration. URL prefixes are `en`, `es`, `pt`; Portuguese content is
 * Brazilian Portuguese, exposed as `pt-BR` in `lang`, `hreflang` and Open Graph.
 * Mirrors `i18n.locales` in astro.config.mjs.
 */
export const locales = ['en', 'es', 'pt'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';

interface LocaleMeta {
  /** Value for <html lang> and hreflang. */
  lang: string;
  /** Open Graph locale (language_TERRITORY). */
  ogLocale: string;
  /** Name shown in the language selector, in its own language. */
  label: string;
}

export const localeMeta: Record<Locale, LocaleMeta> = {
  en: { lang: 'en', ogLocale: 'en_US', label: 'English' },
  es: { lang: 'es', ogLocale: 'es_ES', label: 'Español' },
  pt: { lang: 'pt-BR', ogLocale: 'pt_BR', label: 'Português' },
};

export function isLocale(value: string | undefined): value is Locale {
  return (locales as readonly string[]).includes(value ?? '');
}
