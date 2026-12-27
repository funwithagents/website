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

/** The map: its repositories with their links, and the arrows to draw inside each project. */
export async function getMap() {
  const page = await getEntry('mapPage', 'map');
  if (!page) throw new Error('content/pages/map.md is missing');
  const { groups } = await getProjectGroups();
  const listed = groups.flatMap((g) => g.projects).flatMap((project) => project.data.repos.map((r) => ({ ...r, project })));
  const byName = new Map(listed.map((r) => [r.name, r]));
  if (byName.size !== listed.length) throw new Error('content/projects: a repository is listed twice');
  const get = (name: string, from: string) => {
    const found = byName.get(name);
    if (!found) throw new Error(`${from}: there is no repository "${name}"`);
    return found;
  };
  const agent = get(page.data.agent.repo, 'content/pages/map.md');
  for (const { name, uses, options, project } of listed) {
    const links = [...uses, ...options];
    for (const l of links) get(l, `content/projects/${project.id}.md, ${name}`);
    if (new Set([name, ...links]).size !== links.length + 1)
      throw new Error(`content/projects/${project.id}.md, ${name}: it names itself, or a repository twice`);
  }
  // The ones to show, without their links to the others.
  const shown = listed.filter((r) => r.onMap);
  const visible = (names: string[]) => names.filter((n) => byName.get(n)?.onMap);
  for (const r of shown) byName.set(r.name, { ...r, uses: visible(r.uses), options: visible(r.options) });

  // A link is a shortcut when a longer way leads there too. What is needed must stay needed all along that way.
  const next = (name: string, needed: boolean) => {
    const { uses, options } = get(name, 'map');
    return needed ? uses : [...uses, ...options];
  };
  const leads = (from: string, to: string, needed: boolean): boolean =>
    next(from, needed).some((n) => n === to || leads(n, to, needed));
  const arrows = (name: string) =>
    [true, false].flatMap((needed) => {
      const { uses, options } = get(name, 'map');
      return (needed ? uses : options)
        .filter((to) => !next(name, needed).some((n) => n !== to && leads(n, to, needed)))
        .map((to) => ({ from: name, to, needed }));
    });

  const linked = shown.map((r) => get(r.name, 'map'));
  const repos = linked.map((r) => ({
    ...r, usedBy: linked.filter((o) => [...o.uses, ...o.options].includes(r.name)).map((o) => o.name),
  }));
  // The apps are a line of their own above the agent, without a graph.
  const parts = groups.filter((g) => g.id !== 'apps').map((g) => ({
    id: g.id, title: page.data.titles[g.id] ?? g.title,
    projects: g.projects.map((project) => {
      const own = repos.filter((r) => r.project.id === project.id && r.name !== agent.name);
      const nodes = own.map((r) => ({ name: r.name, row: r.row, minor: r.minor, elsewhere: undefined as string | undefined }));
      const drawn = own.flatMap((r) => arrows(r.name));
      // A repository of another project is shown again, beside the one that uses it.
      for (const a of drawn) {
        if (nodes.some((n) => n.name === a.to)) continue;
        const user = nodes.find((n) => n.name === a.from)!;
        nodes.push({ name: a.to, row: user.row, minor: true, elsewhere: get(a.to, 'map').project.data.title });
      }
      const at = (name: string) => nodes.find((n) => n.name === name)!;
      for (const { from, to } of drawn) {
        const [a, b] = [at(from), at(to)];
        const straight = a.minor === b.minor && b.row === a.row + 1;
        if (!straight && (a.minor || !b.minor))
          throw new Error(`content/projects/${project.id}.md: put ${to} just below ${from}, or make it minor`);
      }
      if (new Set(nodes.map((n) => `${n.row},${n.minor}`)).size !== nodes.length)
        throw new Error(`content/projects/${project.id}.md: two repositories have the same place on the map`);
      return { project, repos: own, nodes, arrows: drawn.map((a) => ({ ...a, start: at(a.from), end: at(a.to) })) };
    }).filter((p) => p.repos.length),
  }));
  return {
    page: page.data, repos,
    agent: repos.find((r) => r.name === agent.name)!,
    apps: repos.filter((r) => r.project.data.group === 'apps'),
    appsTitle: groups.find((g) => g.id === 'apps')?.title,
    parts: parts.map((p) => ({
      ...p, needed: p.projects.some((x) => x.repos.some((r) => agent.uses.includes(r.name))),
    })),
  };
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
