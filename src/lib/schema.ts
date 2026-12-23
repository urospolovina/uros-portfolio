import { person, portrait, publicEmail, site, socialProfiles } from '@/data/profile';
import { getCopy, languageTag, localizePath, type Locale } from './i18n';

type Node = Record<string, unknown>;

export interface Crumb {
  name: string;
  path: string;
}

export const absoluteUrl = (path: string) => new URL(path, site.origin).href;

const personRef = { '@id': site.personId };

const personNode = (locale: Locale): Node => {
  const t = getCopy(locale);
  return {
    '@type': 'Person',
    '@id': site.personId,
    name: person.internationalName,
    alternateName: person.nativeName,
    givenName: person.givenName,
    familyName: person.familyName,
    url: absoluteUrl('/'),
    mainEntityOfPage: absoluteUrl(localizePath(locale, '/about/')),
    jobTitle: t.profile.jobTitle,
    description: t.profile.summary,
    ...(publicEmail && { email: `mailto:${publicEmail}` }),
    ...(portrait && { image: absoluteUrl(portrait.src) }),
    address: {
      '@type': 'PostalAddress',
      addressLocality: t.profile.city,
      addressCountry: person.countryCode,
    },
    sameAs: socialProfiles.map((profile) => profile.url),
    knowsAbout: t.profile.knowsAbout,
    worksFor: { '@type': 'Organization', name: 'Clever doo' },
    alumniOf: t.education.map(({ school, university }) => ({
      '@type': 'CollegeOrUniversity',
      name: school,
      parentOrganization: { '@type': 'CollegeOrUniversity', name: university },
    })),
    hasCredential: [
      ...t.education.map(({ degree, school }) => ({
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'degree',
        name: degree,
        recognizedBy: { '@type': 'CollegeOrUniversity', name: school },
      })),
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'certification',
        name: t.profile.credential,
      },
    ],
  };
};

export interface PageSchema {
  locale: Locale;
  /** Path including the language prefix. */
  path: string;
  title: string;
  description: string;
  image: string;
  /** schema.org page types, such as 'AboutPage'. */
  pageType: string | string[];
  /** True on pages whose main subject is Uros. */
  aboutPerson?: boolean;
  breadcrumbs: Crumb[];
  /** Main content of the page, such as a CreativeWork or BlogPosting. */
  mainEntity?: Node;
}

export const pageGraph = (page: PageSchema): Node => {
  const url = absoluteUrl(page.path);
  const mainEntity = page.mainEntity && { '@id': `${url}#main`, ...page.mainEntity };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      personNode(page.locale),
      {
        '@type': 'WebSite',
        '@id': site.websiteId,
        url: absoluteUrl('/'),
        name: person.internationalName,
        alternateName: person.nativeName,
        inLanguage: Object.values(languageTag),
        publisher: personRef,
      },
      {
        '@type': page.pageType,
        '@id': `${url}#webpage`,
        url,
        name: page.title,
        description: page.description,
        inLanguage: languageTag[page.locale],
        isPartOf: { '@id': site.websiteId },
        author: personRef,
        primaryImageOfPage: { '@type': 'ImageObject', url: page.image, width: 1200, height: 630 },
        ...(page.aboutPerson && { about: personRef, mainEntity: personRef }),
        ...(mainEntity && { mainEntity: { '@id': mainEntity['@id'] } }),
        ...(page.breadcrumbs.length > 0 && { breadcrumb: { '@id': `${url}#breadcrumb` } }),
      },
      ...(page.breadcrumbs.length > 0
        ? [
            {
              '@type': 'BreadcrumbList',
              '@id': `${url}#breadcrumb`,
              itemListElement: page.breadcrumbs.map((crumb, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                name: crumb.name,
                item: absoluteUrl(crumb.path),
              })),
            },
          ]
        : []),
      ...(mainEntity ? [mainEntity] : []),
    ],
  };
};

export const authorRef = personRef;
