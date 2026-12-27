# funwithagents website

The source of [funwithagents.com](https://funwithagents.com): a static site built with [Astro](https://astro.build) and published on GitHub Pages.

| Folder | What's there |
|---|---|
| `content/` | Everything you read on the site: articles, demos, projects and pages |
| `site/` | The code that turns it into a website |

## Show or hide the demos and the articles

`content/pages/sections.md` has one line for each: `visible` or `hidden`. A hidden part has no page on the published site, and nothing links to it. The local site still shows it, with "(hidden)" in the menu.

To see the site as it will be published, run `npm run preview` in `site/`, then open http://localhost:4322.

If a text links to a hidden page, the check stops the publication and names the link.

## Demo or article?

| You have something to | Write |
|---|---|
| Show | A demo |
| Say | An article, of any length |
| Show, with a lot to explain | One of each, linked together |

A LinkedIn post then links to it.

## Publish an article

1. Create `content/writing/<its-address>/index.md`:

   ```markdown
   ---
   title: My article
   date: 2027-01-07
   summary: One or two sentences, shown in lists and link previews.
   projects: [wica-interaction, reachy-mini]
   ---

   The text, in Markdown.
   ```

   `projects` lists files of `content/projects/`, without `.md`: each of those pages then links to it. The reading time is worked out from the text.

2. Put its images in the same folder and use them with `![What it shows](photo.jpg)`.
3. Push to `main`. The writing page, the project pages, the home page and the RSS feed update themselves.

Optional header fields: `draft: true` (visible locally only), `featured: true` (shown before the others on the home page), `cover` with `coverAlt` (a large image), `video` with `videoTitle` (a YouTube video id). A missing or misspelled field stops the publication, and the live site stays as it was.

For a text that was first a LinkedIn post, add `linkedin:` with the address of the post. The article gets a "LinkedIn post" tag and a link to discuss it there. Write `linkedin: true` while you don't have the address.

To invite readers to react somewhere else, add links at the end of the text:

```yaml
links:
  - text: Discuss on GitHub
    url: https://github.com/funwithagents/...
```

For an article published only on another site, write the header with no text below it, and say where it is. It shows in every list and opens there:

```yaml
external:
  site: Hugging Face
  url: https://huggingface.co/blog/...
```

This repository is public once pushed, so a draft in it can be read on GitHub. To keep one private, leave it in `analysis/`, which git ignores.

## Add a demo

A demo is a folder, `content/demos/<its-address>/`, with its images and one or two files. Copy another one.

- **`index.md`, the demo:** what it shows. It needs an `image` (16:9) with its `imageAlt`, and the `projects` it shows: each of those pages then links to it. `order` sets its place; the first one is the large card. `video` (the id at the end of the YouTube link, which works for an unlisted video too) takes the image's place at the top of the page.
- **`run.md`, how to run it:** what it `needs`, then the commands. Leave this file out when a reader can't run the demo.

The repositories keep changing, so a demo runs a fixed version:

1. Run the demo from a fresh install to its end.
2. Tag that commit in its repository, such as `demo-reachy-story`, and push the tag.
3. Use the tag in the commands (`git clone --branch demo-reachy-story ...`, or `...naoqi-sim@demo-nao"` for `uv tool install`), and say so in the header:

   ```yaml
   tested:
     date: 2027-01-07
     repo: wica-interaction
     tag: demo-reachy-story
   ```

To move a demo to a newer version, do the same with a new tag. Until `tested` is there, the local site shows "Not tested yet".

## Add a project

Create `content/projects/<its-address>.md`, copying another one's header. It needs a `group`, an `image` (16:9, in `content/projects/images/`) with its `imageAlt`, and at least one repository. The [map](https://funwithagents.com/map/) shows them all. `row` is a repository's place in its project's box there, from the top, and `minor: true` makes it a small one on the right, for what the others rest on. `uses` names the other repositories here that it always needs, and `options` those it can work with. `onMap: false` keeps a repository on its project's page only. Copy them from what the repository declares (its `pyproject.toml`), and update them when that changes. `seoTitle` is its title in search results, such as "Streaming text-to-speech for Python". `related` lists the projects shown at the bottom of its page. The home page's texts, principles and featured projects are in `content/pages/home.md`.

## Run it locally

Needs Node 24.

```bash
cd site
npm install
npm run dev
```

`npm run check` runs what CI runs: types, build and internal links.
