import { getCollection } from 'astro:content';

/** Newest first. Drafts are visible in development only. */
export async function getPosts() {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export const isoDate = (date: Date) => date.toISOString().slice(0, 10);
