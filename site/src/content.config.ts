import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// The one place that says where the content is. To move it to its own
// repository, check that repository out here (or change this path).
const CONTENT = '../content';

const writing = defineCollection({
  loader: glob({
    base: `${CONTENT}/writing`,
    pattern: '*/index.md',
    generateId: ({ entry }) => entry.replace(/\/index\.md$/, ''),
  }),
  schema: ({ image }) =>
    z.strictObject({
      title: z.string(),
      date: z.coerce.date(),
      summary: z.string(),
      projects: z.array(reference('projects')).default([]),
      draft: z.boolean().default(false),
      // Shown first on the home page and on its projects' pages.
      featured: z.boolean().default(false),
      // First published as a LinkedIn post: its address, or true until it is known.
      linkedin: z.union([z.url(), z.literal(true)]).optional(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      video: z.string().optional(),
      videoTitle: z.string().optional(),
      // Shown at the end of the text, such as "Discuss on LinkedIn".
      links: z.array(z.strictObject({ text: z.string(), url: z.url() })).default([]),
      // Published on another site: listed here, read there.
      external: z.strictObject({ site: z.string(), url: z.url() }).optional(),
    })
      .refine((a) => !a.cover || a.coverAlt, 'A cover needs a coverAlt')
      .refine((a) => !a.external || (!a.links.length && !a.cover && !a.video), 'An external article has no page here: remove links, cover and video'),
});

const group = z.enum(['framework', 'capabilities', 'embodiments', 'apps']);

// The body switcher, shown on a project page that has one.
const bodies = z.strictObject({
  title: z.string(), intro: z.string(), agent: z.string(), note: z.string(),
  items: z.array(z.strictObject({
    id: z.enum(['computer', 'reachy', 'nao']),
    name: z.string(), line: z.string(), can: z.array(z.string()), command: z.string(),
  })).min(1),
});

const projects = defineCollection({
  loader: glob({ base: `${CONTENT}/projects`, pattern: '*.md' }),
  schema: ({ image }) => z.strictObject({
    title: z.string(),
    // The title in search results and browser tabs, when `title` alone says too little.
    seoTitle: z.string().optional(),
    summary: z.string(),
    group,
    order: z.number(),
    image: image(),
    imageAlt: z.string(),
    imageCredit: z.string().optional(),
    related: z.array(reference('projects')).default([]),
    repos: z.array(z.strictObject({
      name: z.string(),
      text: z.string(),
      // Its row in its project's box on the map. A minor one is smaller, on the right.
      row: z.number().int().min(1).default(1),
      minor: z.boolean().default(false),
      // The repositories here that it always needs, then those it can work with.
      uses: z.array(z.string()).default([]),
      options: z.array(z.string()).default([]),
      // Listed on the project's page only when false.
      onMap: z.boolean().default(true),
    })).min(1),
    video: z.string().optional(),
    videoTitle: z.string().optional(),
    // The moving WICA drawing, above the text, in place of the image.
    diagram: z.boolean().default(false),
    bodies: bodies.optional(),
  }),
});

const demos = defineCollection({
  loader: glob({
    base: `${CONTENT}/demos`,
    pattern: '*/index.md',
    generateId: ({ entry }) => entry.replace(/\/index\.md$/, ''),
  }),
  schema: ({ image }) => z.strictObject({
    title: z.string(),
    summary: z.string(),
    order: z.number(),
    image: image(),
    imageAlt: z.string(),
    imageCredit: z.string().optional(),
    video: z.string().optional(),
    videoTitle: z.string().optional(),
    projects: z.array(reference('projects')).min(1),
  }),
});

// How to run a demo yourself: a run.md beside its index.md, for the demos that can be.
const runs = defineCollection({
  loader: glob({
    base: `${CONTENT}/demos`,
    pattern: '*/run.md',
    generateId: ({ entry }) => entry.replace(/\/run\.md$/, ''),
  }),
  schema: z.strictObject({
    needs: z.array(z.string()).min(1),
    // The version it was last run with, from a fresh install to the end: a tag of that repository.
    tested: z.strictObject({ date: z.coerce.date(), repo: z.string(), tag: z.string() }).optional(),
  }),
});

const home = defineCollection({
  loader: glob({ base: `${CONTENT}/pages`, pattern: 'home.md' }),
  schema: ({ image }) =>
    z.strictObject({
      title: z.string(),
      seoTitle: z.string(),
      intro: z.string(),
      seo: z.string(),
      // Shown when a page without its own photo is shared, 1200 by 630.
      share: image(),
      demo: z.strictObject({
        image: image(), alt: z.string(), caption: z.string(), action: z.string(), all: z.string(),
        // The id at the end of the YouTube link.
        video: z.string(),
      }),
      principles: z.strictObject({
        title: z.string(),
        intro: z.string(),
        items: z.array(z.strictObject({
          title: z.string(),
          text: z.string(),
          // Without an image, the moving WICA drawing is shown.
          image: image().optional(),
          action: z.string(),
          link: z.string().startsWith('/'),
        })).min(1),
      }),
      projects: z.strictObject({
        title: z.string(), intro: z.string(), action: z.string(), featured: z.array(reference('projects')).min(1),
      }),
      writing: z.strictObject({ title: z.string(), intro: z.string(), action: z.string() }),
      about: z.strictObject({ title: z.string(), text: z.string(), action: z.string() }),
    }),
});

const about = defineCollection({
  loader: glob({ base: `${CONTENT}/pages`, pattern: 'about.md' }),
  schema: z.strictObject({ title: z.string(), seoTitle: z.string(), intro: z.string(), seo: z.string() }),
});

const demosPage = defineCollection({
  loader: glob({ base: `${CONTENT}/pages`, pattern: 'demos.md' }),
  schema: z.strictObject({ title: z.string(), intro: z.string(), seo: z.string() }),
});

const projectsPage = defineCollection({
  loader: glob({ base: `${CONTENT}/pages`, pattern: 'projects.md' }),
  schema: z.strictObject({
    title: z.string(),
    seoTitle: z.string(),
    intro: z.string(),
    // The link to the map of the repositories.
    map: z.string(),
    seo: z.string(),
    groups: z.array(z.strictObject({ id: group, title: z.string(), text: z.string() })),
  }),
});

const mapPage = defineCollection({
  loader: glob({ base: `${CONTENT}/pages`, pattern: 'map.md' }),
  schema: z.strictObject({
    title: z.string(),
    seoTitle: z.string(),
    intro: z.string(),
    seo: z.string(),
    // The repository that brings the groups together: above them, and selected when the page opens.
    agent: z.strictObject({ repo: z.string(), title: z.string() }),
    // A group's title here, when it differs from the one on the Projects page.
    titles: z.partialRecord(group, z.string()).default({}),
  }),
});

// Which parts of the site are published.
const shown = z.enum(['visible', 'hidden']);
const sections = defineCollection({
  loader: glob({ base: `${CONTENT}/pages`, pattern: 'sections.md' }),
  schema: z.strictObject({ demos: shown, writing: shown }),
});

export const collections = { sections, writing, projects, demos, runs, home, about, demosPage, projectsPage, mapPage };
