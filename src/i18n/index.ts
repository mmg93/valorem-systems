import type { Locale } from './config';
import en, { type Dictionary } from './dictionaries/en';
import es from './dictionaries/es';
import pt from './dictionaries/pt';

export const dictionaries: Record<Locale, Dictionary> = { en, es, pt };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** Replaces `{name}` placeholders: format('{n} min', { n: 4 }) → '4 min'. */
export function format(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}

export type { Dictionary };
export * from './config';
export * from './routes';
