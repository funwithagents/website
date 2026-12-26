import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

export type Writing = CollectionEntry<'writing'>;

/** Whether a part of the site is hidden, from content/pages/sections.md. */
export async function isHidden(section: 'demos' | 'writing') {
  const sections = await getEntry('sections', 'sections');
  if (!sections) throw new Error('content/pages/sections.md is missing');
  return sections.data[section] === 'hidden';
}

/** Whether to leave it out: `npm run dev` shows hidden parts too. */
const isLeftOut = async (section: 'demos' | 'writing') => !import.meta.env.DEV && (await isHidden(section));

/** For a section's own page: the one page to build, or none. */
export const sectionPaths = async (section: 'demos' | 'writing') =>
  (await isLeftOut(section)) ? [] : [{ params: { index: undefined } }];

/** Articles, newest first: none when hidden. Drafts show in `npm run dev` only. */
export async function getWriting() {
  const projects = new Set((await getCollection('projects')).map((p) => p.id));
  const all = await getCollection('writing');
  for (const { id, data, body } of all) {
    if (data.external && body?.trim())
      throw new Error(`content/writing/${id}: an external article has no page here, so its text would never show`);
    for (const p of data.projects)
      if (!projects.has(p.id)) throw new Error(`content/writing/${id}: there is no project "${p.id}"`);
  }
  if (await isLeftOut('writing')) return [];
  return all
    .filter(({ data }) => import.meta.env.DEV || !data.draft)
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Where an article is read: its page here, or the site that published it. */
export const writingUrl = ({ id, data }: Writing) => data.external?.url ?? `/writing/${id}/`;

/** Featured articles before the others, each newest first. */
export const featuredFirst = (writing: Writing[]) =>
  [...writing].sort((a, b) => Number(b.data.featured) - Number(a.data.featured));

/** "2 min read", at 220 words a minute. Nothing for an article read on another site. */
export function readingTime({ data, body }: Writing) {
  if (data.external) return undefined;
  const words = (body ?? '').replace(/```[\s\S]*?```/g, ' ').match(/[\p{L}\p{N}]+/gu)?.length ?? 0;
  return `${Math.max(1, Math.round(words / 220))} min read`;
}

/** Projects named in a header, in its order. `from` is the file that names them. */
export async function findProjects(named: { id: string }[], from: string) {
  const all = await getCollection('projects');
  return named.map(({ id }) => {
    const found = all.find((p) => p.id === id);
    if (!found) throw new Error(`${from}: there is no project "${id}"`);
    return found;
  });
}

/** The groups of the projects page, in its order, each with its projects. */
export async function getProjectGroups() {
  const page = await getEntry('projectsPage', 'projects');
  if (!page) throw new Error('content/pages/projects.md is missing');
  const all = (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);
  const groups = page.data.groups.map((g) => ({ ...g, projects: all.filter((p) => p.data.group === g.id) }));
  const lost = all.find((p) => !groups.some((g) => g.id === p.data.group));
  if (lost) throw new Error(`content/pages/projects.md has no group "${lost.data.group}", used by ${lost.id}`);
  return { page: page.data, groups };
}

/** The demos, in their order, each with how to run it when it can be: none when hidden. */
export async function getDemos() {
  const all = await getCollection('demos');
  const runs = await getCollection('runs');
  for (const { id } of runs)
    if (!all.some((d) => d.id === id)) throw new Error(`content/demos/${id}: run.md needs an index.md beside it`);
  for (const { id, data } of all) await findProjects(data.projects, `content/demos/${id}/index.md`);
  for (const { id, data, body } of runs)
    if (data.tested && !body?.includes(data.tested.tag))
      throw new Error(`content/demos/${id}/run.md: the commands don't use the tested version, "${data.tested.tag}"`);
  if (await isLeftOut('demos')) return [];
  return all
    .sort((a, b) => a.data.order - b.data.order)
    .map((demo) => ({ ...demo, run: runs.find((r) => r.id === demo.id) }));
}
export type Demo = Awaited<ReturnType<typeof getDemos>>[number];

/** What a demo offers, shown on its card. */
export const demoTags = ({ data, run }: Demo) =>
  [data.video && 'Video', run && 'Try it yourself'].filter((t) => typeof t === 'string');

export async function getPage<T extends 'home' | 'about'>(name: T) {
  const page = await getEntry(name, name);
  if (!page) throw new Error(`content/pages/${name}.md is missing`);
  return page;
}

// Dates in the header are plain days: read them as UTC so they never shift.
export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
