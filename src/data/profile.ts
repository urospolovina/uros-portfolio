/**
 * Facts that read the same in every language: names, addresses, dates, technologies.
 * Wording lives in src/i18n/en.ts and src/i18n/sr.ts.
 */

export const site = {
  origin: 'https://urospolovina.com',
  personId: 'https://urospolovina.com/#person',
  websiteId: 'https://urospolovina.com/#website',
} as const;

export const person = {
  nativeName: 'Uroš Polovina',
  internationalName: 'Uros Polovina',
  givenName: 'Uroš',
  familyName: 'Polovina',
  countryCode: 'RS',
} as const;

/**
 * Public contact email, forwarded by Cloudflare Email Routing (docs/DEPLOYMENT.md). Set only here.
 * Used by the contact section, contact page, llms.txt and structured data.
 * Set to undefined to show LinkedIn only.
 */
export const publicEmail = 'contact@urospolovina.com' as string | undefined;

/** Add only profiles that belong to Uros. They are published as schema.org sameAs links. */
export const socialProfiles = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/uros-polovina/' },
] as const;

export const linkedIn = socialProfiles[0];

/**
 * Optional files. Leave undefined until the approved file is in place.
 * Portrait: import an image from src/assets here, and the hero and structured data pick it up.
 * CV: put the PDF in public/ and set its path, such as '/uros-polovina-cv.pdf'.
 */
export const portrait = undefined as ImageMetadata | undefined;
export const cvPath = undefined as string | undefined;

interface Role {
  /** Month as YYYY-MM. */
  start: string;
  /** Month as YYYY-MM, or null while the role is current. */
  end: string | null;
  track: 'software' | 'service';
}

/** Newest first. */
export const roleOrder = ['clever', 'inboxstorage', 'military'] as const;
export type RoleId = (typeof roleOrder)[number];

export const roles: Record<RoleId, Role> = {
  clever: { start: '2022-11', end: null, track: 'software' },
  inboxstorage: { start: '2021-10', end: '2022-09', track: 'software' },
  military: { start: '2014-09', end: '2023-11', track: 'service' },
};

export const projectOrder = [
  'pausal',
  'pausal-ai-integration',
  'bedem',
  'unbag',
  'inboxstorage',
] as const;
export type ProjectId = (typeof projectOrder)[number];
