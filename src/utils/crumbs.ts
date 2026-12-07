import { getDictionary, pagePath, type Locale, type PageKey } from '../i18n';

export interface Crumb {
  name: string;
  path: string;
}

/** Breadcrumb trail starting at the localized home page. */
export function crumbs(locale: Locale, ...rest: Crumb[]): Crumb[] {
  return [{ name: getDictionary(locale).common.home, path: pagePath(locale, 'home') }, ...rest];
}

/** Crumb for a top-level page, named with its navigation label. */
export function pageCrumb(
  locale: Locale,
  key: PageKey & keyof ReturnType<typeof getDictionary>['nav'],
): Crumb {
  return { name: getDictionary(locale).nav[key], path: pagePath(locale, key) };
}
