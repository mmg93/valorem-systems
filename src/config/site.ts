/**
 * Central company data.
 *
 * Content-integrity rule: nothing here may be invented. Fields the owner has not
 * provided stay `null` (or empty) and every element that depends on them is hidden.
 * See docs/LAUNCH-CHECKLIST.md → "Pending business information".
 */
export const company = {
  name: 'Valorem Systems',
  /** Registered legal name — pending owner confirmation. */
  legalName: null as string | null,
  /** Public contact e-mail — pending. The contact form is the only channel until provided. */
  email: null as string | null,
  /** Public phone number — pending. */
  phone: null as string | null,
  /** Registered address — pending. */
  address: null as string | null,
  /** Founding date (ISO) — pending. */
  foundingDate: null as string | null,
  /** Official social profiles (absolute URLs). Only real, owner-confirmed profiles. */
  socialProfiles: [] as { label: string; url: string }[],
} as const;

/** Name of the Netlify form; must match the hidden `form-name` field. */
export const contactFormName = 'contact';

/** Date the legal drafts were last revised (ISO). Update with every revision. */
export const legalLastUpdated = '2026-12-06';
