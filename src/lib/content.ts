import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { projectOrder, type ProjectId } from '@/data/profile';
import type { Locale } from './i18n';

export interface Project {
  id: ProjectId;
  path: string;
  entry: CollectionEntry<'projects'>;
}

export const getProject = async (locale: Locale, id: ProjectId): Promise<Project> => {
  const entry = await getEntry('projects', `${locale}/${id}`);
  if (!entry) throw new Error(`Missing case study: src/content/projects/${locale}/${id}.md`);
  return { id, path: `/projects/${id}/`, entry };
};

export const getProjects = (locale: Locale) =>
  Promise.all(projectOrder.map((id) => getProject(locale, id)));

/** Published articles in one language, newest first. Drafts are never built. */
export const getInsights = async (locale: Locale) =>
  (await getCollection('insights', ({ id, data }) => id.startsWith(`${locale}/`) && !data.draft))
    .map((entry) => ({ entry, path: `/insights/${entry.id.slice(locale.length + 1)}/` }))
    .sort((a, b) => b.entry.data.published.valueOf() - a.entry.data.published.valueOf());
