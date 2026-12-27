---
code:
  - site/astro.config.mjs
  - site/src/content.config.ts
  - site/src/content.ts
  - .github/workflows/site.yml
tests:
  - site/scripts/check-links.mjs
---
# Architecture

**Status:** Implemented

## Goal

Publishing an article is adding a folder and pushing. It never touches the site's code.

## Decisions

| Decision | Why |
|---|---|
| Content and code in one repository, two folders | The same separation as two repositories, without a cross-repository token or workflow |
| The content's path is set once, in `content.config.ts` | Moving `content/` to its own repository changes that path or the CI checkout, not the articles |
| Headers validated by strict schemas | A mistake fails the build, and the live site stays as it was |
| One kind of article, with its reading time | A short text and a long one differ by length, which the reading time shows. A second type meant a choice each time, with no clear limit. `featured` puts one forward |
| A LinkedIn post is an article with a tag | The tag says where the text comes from, which explains its format. It is not a second type: nothing else changes |
| Demos and articles can be hidden | `content/pages/sections.md` hides either from the published site, so the first version can go out before they are ready. Their pages are not built, rather than only unlinked |
| Writing names its projects, never the reverse | The link shows on both pages and is written once. An unknown project fails the build |
| The site presents the project; its author signs it | Visitors come for the projects. The person appears in "Made by", on the about page and in the articles. A personal site can come later |
| The home page gives the ideas, WICA's two pages explain how they work | A principle is written so that it holds without WICA, then names the part that puts it into practice and links to its section. funwithagents is wider than its framework, and the explanation is written once |
| On the home page, navy is only behind drawings | Dark boxes for the title, WICA and three cards in a row felt heavy, and hid where the title ended. The title and the video are apart, and the principles are lines with a picture and a text |
| Demos have pages of their own | A demo shows something working and how to run it, a project explains a part, writing says what was learned. A demo names its projects, never the reverse |
| A demo and how to run it are two files | Not every demo can be run by a reader. Its commands use a tag, because the repositories keep changing, and the page says when that version was tested |
| Articles live here, and can also be listed from another site | The text and its address stay ours. `external` lists what is published elsewhere; `links` sends reactions to a platform, so the site needs no like or comment service |
| Projects in groups, set in `content/pages/projects.md` | The projects page, the breadcrumb and the list beside every project read the same groups |
| Every project has an image and names its related projects | It shows as a card that opens its page, and a visitor can go from one project to the next |
| The map of the repositories is a page of its own, `/map/` | Projects says what each part is for; the map says how they fit together. It has the same groups and projects as the Projects page, under the application that brings them together. Arrows leave out the shortcuts (a link that a longer way already gives), and choosing a repository shows all its links. They are in the projects' headers, and an unknown name fails the build |
| Astro, fully static | Pages load with almost no JavaScript, and any static host can serve them |
| GitHub Pages, published by Actions, on `funwithagents.com` | Free, and no infrastructure to run. The domain is set in the repository's Pages settings |
| Visits counted with GoatCounter | Free and open source: one small script, and no cookies. The only other outside content is a video's YouTube player, in its no-cookie mode |
| Videos on YouTube | No storage or encoding to handle |
| Documentation stays in each repository | A copy here would go stale |

## Later

- **An avatar connected to a WICA agent.** The avatar is a client component in `site/`. The agent runs on a separate server, with its own access and usage limits, and the site keeps working when that server is down. It needs its own spec first.
- **Private drafts or other writers.** These are the reasons that would justify a separate content repository.
