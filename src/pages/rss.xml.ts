import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts } from '../data/blog';
import { BLOG, USER } from '../data/portfolio';

export async function GET(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: `${USER} — blog`,
    description: BLOG.description,
    site: context.site!,
    items: posts.map(({ id, data }) => ({
      title: data.title,
      description: data.description,
      pubDate: data.pubDate,
      link: `/blog/${id}/`,
    })),
  });
}
