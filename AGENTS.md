# Agent instructions

The website of funwithagents. Read [specs/_index.md](specs/_index.md) before a design decision; [README.md](README.md) says how to publish and run it.

## Project map

| Path | What's there |
|---|---|
| `content/writing/<slug>/index.md` | One article per folder, images beside it |
| `content/projects/*.md` | One page per project, with its group, image, related projects and repositories |
| `content/demos/<slug>/` | One demo per folder: `index.md` shows it, `run.md` says how to run it, if a reader can |
| `content/pages/sections.md` | Whether the demos and the articles are published |
| `content/pages/` | The texts of the home, demos, about, projects and map pages, and the project groups |
| `analysis/` | Drafts and earlier designs. Git ignores it, so it may be missing |
| `site/src/content.config.ts` | Where the content is, and the shape of every header |
| `site/src/content.ts` | How pages read the content: sorting, drafts, groups, dates |
| `site/src/pages/`, `layouts/`, `components/`, `styles/` | The site |
| `site/scripts/check-links.mjs` | Fails on a broken internal link in the built site |
| `.github/workflows/site.yml` | Checks every pull request, publishes `main` |

## Rules

- **Editorial text goes in `content/`.** `site/` holds only interface labels (menu, "You need").
- **Articles and demos are plain Markdown.** No component or HTML in them; a new need becomes a header field.
- **Everything is static.** No secret and no server code here. Anything that needs a server is a separate service.
- **`tested` in a demo's `run.md` is a fact.** Set it only after running the demo from a fresh install to its end, at that tag.
- **Claims match the repositories.** Say what is validated and where (robot, simulator), as each project's README does.

## Specs, when they earn their place

This repository uses a light version of the family's spec-driven workflow.

- A change of content, wording or style needs no spec.
- A change of architecture updates its spec in the same change.
- A feature with a design of its own (the avatar, search) gets a spec before code. Create `plans/` with the first feature big enough to need one.
- Statuses: `Draft` → `Stable` (design settled) → `Implemented` (code matches), or `Updated` when code lags behind an edited spec. Keep the file and the index in step.

## Verification

After any change: `cd site && npm run check`. For a visual change, look at the page at phone and desktop widths.
