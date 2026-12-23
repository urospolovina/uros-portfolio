import { en } from '@/i18n/en';
import { sr } from '@/i18n/sr';
import type { Copy } from '@/i18n/types';

export const locales = ['en', 'sr'] as const;
export type Locale = (typeof locales)[number];

/** BCP 47 tags used for lang, hreflang and structured data. */
export const languageTag: Record<Locale, string> = { en: 'en', sr: 'sr-Latn' };

const copy: Record<Locale, Copy> = { en, sr };
export const getCopy = (locale: Locale) => copy[locale];

export const otherLocale = (locale: Locale): Locale => (locale === 'en' ? 'sr' : 'en');

/** localizePath('sr', '/about/') is '/sr/about/'. English has no prefix. */
export const localizePath = (locale: Locale, path: string) =>
  locale === 'en' ? path : `/${locale}${path}`;

/** Static paths for pages under src/pages/[...locale]/. */
export const localePaths = () =>
  locales.map((locale) => ({
    params: { locale: locale === 'en' ? undefined : locale },
    props: { locale },
  }));

const formatMonth = (locale: Locale, month: string) =>
  new Intl.DateTimeFormat(locale === 'en' ? 'en' : 'sr-Latn-RS', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
    .format(new Date(`${month}-01T00:00:00Z`))
    .replace(/\.$/, '');

export const formatPeriod = (locale: Locale, role: { start: string; end: string | null }) => {
  const end = role.end ? formatMonth(locale, role.end) : getCopy(locale).ui.present;
  return `${formatMonth(locale, role.start)} – ${end}`;
};
