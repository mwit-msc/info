import { getCollection } from 'astro:content';
import { guidePath } from './paths';

export type Chunk = { url: string; title: string; topic: string; heading: string; text: string };

const strip = (html: string) =>
  html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/\s+/g, ' ')
    .trim();

/**
 * Every guide split into passages: one for title and summary, then one per
 * `##` section (long sections cut at 700 characters). Search and Ask both
 * read these, so a hit can point at the exact section.
 */
export async function guideChunks(): Promise<Chunk[]> {
  const topics = new Map((await getCollection('topics')).map((t) => [t.id, t.data.title]));
  const out: Chunk[] = [];
  for (const g of await getCollection('guides')) {
    const base = { url: guidePath(g.id), title: g.data.title, topic: topics.get(g.data.topic) ?? '' };
    out.push({ ...base, heading: '', text: `${g.data.title} ${g.data.summary}` });
    const parts = (g.rendered?.html ?? '').split(/<h2[^>]*>/);
    for (const part of parts.slice(1)) {
      const [h, rest = ''] = part.split(/<\/h2>/);
      const text = strip(rest);
      for (let i = 0; i < text.length; i += 700) {
        out.push({ ...base, heading: strip(h), text: text.slice(i, i + 700) });
      }
    }
  }
  return out;
}
