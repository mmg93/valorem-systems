/**
 * Schema.org JSON-LD builders. Only facts that exist are emitted:
 * no address, phone, founding date or ratings until the owner provides them.
 */
import { company } from '../config/site';

type Json = Record<string, unknown>;

/** Serializes JSON-LD safely for embedding inside <script>. */
export function jsonLdString(data: Json): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function organization(site: URL, description: string): Json {
  const data: Json = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': new URL('/#organization', site).href,
    name: company.name,
    url: new URL('/', site).href,
    logo: new URL('/brand/valorem-systems-mark-512.png', site).href,
    description,
  };
  if (company.legalName) data['legalName'] = company.legalName;
  if (company.email) data['email'] = company.email;
  if (company.phone) data['telephone'] = company.phone;
  if (company.foundingDate) data['foundingDate'] = company.foundingDate;
  if (company.socialProfiles.length) data['sameAs'] = company.socialProfiles.map((p) => p.url);
  return data;
}

export function website(site: URL, url: string, lang: string, description: string): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: company.name,
    url,
    inLanguage: lang,
    description,
    publisher: { '@id': new URL('/#organization', site).href },
  };
}

export function service(
  site: URL,
  url: string,
  lang: string,
  name: string,
  description: string,
): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url,
    inLanguage: lang,
    provider: {
      '@type': 'Organization',
      '@id': new URL('/#organization', site).href,
      name: company.name,
    },
  };
}

export function article(
  site: URL,
  input: {
    url: string;
    lang: string;
    headline: string;
    description: string;
    image: string;
    published: Date;
    modified?: Date | undefined;
  },
): Json {
  const org = {
    '@type': 'Organization',
    '@id': new URL('/#organization', site).href,
    name: company.name,
  };
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: input.headline,
    description: input.description,
    url: input.url,
    mainEntityOfPage: input.url,
    inLanguage: input.lang,
    datePublished: input.published.toISOString().slice(0, 10),
    dateModified: (input.modified ?? input.published).toISOString().slice(0, 10),
    author: org,
    publisher: org,
    image: input.image,
  };
}

export function breadcrumbList(site: URL, items: { name: string; path: string }[]): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: new URL(item.path, site).href,
    })),
  };
}
