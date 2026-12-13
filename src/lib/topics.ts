import { getCollection } from 'astro:content';

// Topics that have at least one guide, in display order. A topic with no
// guides gets no page and no nav entry until someone writes one.
export async function activeTopics() {
  const [topics, guides] = await Promise.all([getCollection('topics'), getCollection('guides')]);
  const used = new Set(guides.map((g) => g.data.topic));
  return topics.filter((t) => used.has(t.id)).sort((a, b) => a.data.order - b.data.order);
}
