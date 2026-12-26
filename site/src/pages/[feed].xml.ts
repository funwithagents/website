import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPage, getWriting, sectionPaths, writingUrl } from '../content';

// rss.xml, left out with the articles when they are hidden.
export const getStaticPaths = async () => (await sectionPaths('writing')).map(() => ({ params: { feed: 'rss' } }));

export async function GET(context: APIContext) {
  const { data: home } = await getPage('home');
  return rss({
    title: 'funwithagents',
    description: home.seo,
    site: context.site!,
    items: (await getWriting()).map((item) => ({
      title: item.data.title, description: item.data.summary, pubDate: item.data.date, link: writingUrl(item),
    })),
  });
}
