import { getCollection, type CollectionEntry } from 'astro:content';
import { withBase } from './url';

export type Project = CollectionEntry<'projects'>;

/** Published projects, sorted by `priority` (lower first), then title. */
export async function getProjects(): Promise<Project[]> {
  const all = await getCollection('projects', ({ data }) => !data.draft);
  return all.sort(
    (a, b) =>
      a.data.priority - b.data.priority ||
      a.data.title.localeCompare(b.data.title),
  );
}

export function categoriesOf(p: Project): string[] {
  return [p.data.category, ...p.data.also.filter((c) => c !== p.data.category)];
}

/** The main link for a card: case study page, else demo, else repo. */
export function primaryLink(
  p: Project,
): { href: string; text: string; external: boolean } | null {
  if (p.data.caseStudy)
    return {
      href: withBase(`projects/${p.id}/`),
      text: 'Case study →',
      external: false,
    };
  if (p.data.demo)
    return { href: p.data.demo, text: 'Live demo ↗', external: true };
  if (p.data.repo)
    return { href: p.data.repo, text: 'Source code ↗', external: true };
  return null;
}

/** Names a project is linked to in the Skills section: its tags plus its stack. */
export function skillsOf(p: Project): string[] {
  return [...new Set([...p.data.tags, ...p.data.stack])];
}
