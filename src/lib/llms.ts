import { person, publicEmail, roleOrder, roles, socialProfiles } from '@/data/profile';
import { getInsights, getProjects } from './content';
import { formatPeriod, getCopy } from './i18n';
import { absoluteUrl } from './schema';

const t = getCopy('en');
const link = (name: string, path: string, note: string) =>
  `- [${name}](${absoluteUrl(path)}): ${note}`;
const list = (items: readonly string[]) => items.map((item) => `- ${item}`).join('\n');

const identity = [
  `# ${person.internationalName} (${person.nativeName})`,
  `> ${t.profile.summary}`,
  list([
    `Professional title: ${t.profile.jobTitle}`,
    `Location: ${t.profile.location}`,
    `Website: ${absoluteUrl('/')}`,
    ...(publicEmail ? [`Email: ${publicEmail}`] : []),
    ...socialProfiles.map((profile) => `${profile.name}: ${profile.url}`),
  ]),
];

/** Short index in the llms.txt format, built from the same content as the pages. */
export const llmsTxt = async () => {
  const projects = await getProjects('en');
  const articles = await getInsights('en');
  return [
    ...identity,
    '## Core expertise',
    list(t.expertise.areas.map(({ title, short }) => `${title}: ${short}`)),
    '## Pages',
    [
      link(t.nav.about, '/about/', t.meta.about.description),
      link(t.nav.experience, '/experience/', t.meta.experience.description),
      link(t.nav.projects, '/projects/', t.meta.projects.description),
      link(t.nav.expertise, '/expertise/', t.meta.expertise.description),
      link(t.nav.leadership, '/leadership/', t.meta.leadership.description),
      link(t.nav.contact, '/contact/', t.meta.contact.description),
    ].join('\n'),
    '## Case studies',
    projects.map(({ entry, path }) => link(entry.data.title, path, entry.data.summary)).join('\n'),
    ...(articles.length > 0
      ? [
          '## Articles',
          articles
            .map(({ entry, path }) => link(entry.data.title, path, entry.data.description))
            .join('\n'),
        ]
      : []),
    '## Optional',
    [
      link('Full text', '/llms-full.txt', 'All professional content of this site in one file'),
      link('Serbian version', '/sr/', 'The same site in Serbian (Latin script)'),
    ].join('\n'),
    '',
  ].join('\n\n');
};

/** The site's professional content as one plain-text Markdown file. */
export const llmsFullTxt = async () => {
  const projects = await getProjects('en');
  const sections = (items: { heading: string; paragraphs: string[] }[]) =>
    items.flatMap(({ heading, paragraphs }) => [`### ${heading}`, ...paragraphs]);
  return [
    ...identity,
    '## About',
    ...sections(t.about.sections),
    '## Experience',
    ...roleOrder.flatMap((id) => [
      `### ${t.roles[id].title}, ${t.roles[id].organization}`,
      formatPeriod('en', roles[id]),
      t.roles[id].summary,
      list(t.roles[id].details.flatMap(({ items }) => items)),
    ]),
    '## Education and certification',
    list([
      ...t.education.map(({ degree, school, university }) => `${degree}, ${school}, ${university}`),
      t.profile.credential,
    ]),
    '## Expertise',
    ...t.expertise.areas.flatMap(({ title, text, skills }) => [`### ${title}`, text, list(skills)]),
    '### Technologies',
    list(t.expertise.technologies.map(({ group, items }) => `${group}: ${items.join(', ')}`)),
    '## Leadership',
    list(t.leadership.principles.map(({ title, text }) => `${title}: ${text}`)),
    ...sections(t.leadership.sections),
    ...projects.flatMap(({ entry, path }) => [
      `## Case study: ${entry.data.title}`,
      list([
        `Page: ${absoluteUrl(path)}`,
        `Category: ${entry.data.category}`,
        `Role: ${entry.data.role}`,
        ...(entry.data.period ? [`Period: ${entry.data.period}`] : []),
        ...(entry.data.status ? [`Status: ${entry.data.status}`] : []),
        ...(entry.data.website ? [`Website: ${entry.data.website}`] : []),
      ]),
      // Headings move down one level to sit under the case study title.
      (entry.body ?? '').trim().replace(/^## /gm, '### '),
    ]),
    '',
  ].join('\n\n');
};
