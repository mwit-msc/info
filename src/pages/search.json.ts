import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { guidePath } from '../lib/paths';

// Search index for /search: every guide as plain text. Built once at build time.
export const GET: APIRoute = async () => {
  const topics = new Map((await getCollection('topics')).map((t) => [t.id, t.data.title]));
  const guides = (await getCollection('guides')).map((g) => ({
    url: guidePath(g.id),
    title: g.data.title,
    topic: topics.get(g.data.topic) ?? '',
    summary: g.data.summary,
    body: (g.rendered?.html ?? '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
      .replace(/\s+/g, ' ')
      .trim(),
  }));
  return new Response(JSON.stringify(guides), { headers: { 'Content-Type': 'application/json' } });
};
