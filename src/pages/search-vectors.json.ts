import type { APIRoute } from 'astro';
import { pipeline, env } from '@huggingface/transformers';
import { guideChunks } from '../lib/chunks';
import { EMBED_DTYPE, EMBED_MODEL } from '../lib/embed';

/** Vectors ship as int8 (scale 127) in base64: 384 bytes each. */
const packVector = (v: number[]) =>
  Buffer.from(new Int8Array(v.map((x) => Math.max(-127, Math.min(127, Math.round(x * 127))))).buffer).toString('base64');

// Embeds every guide passage at build time for meaning-based search and Ask.
// The model downloads once into .cache/ (gitignored).
env.cacheDir = `${process.cwd()}/.cache/transformers`;

export const GET: APIRoute = async () => {
  const chunks = await guideChunks();
  const embed = await pipeline('feature-extraction', EMBED_MODEL, { dtype: EMBED_DTYPE });
  const vectors: string[] = [];
  for (let i = 0; i < chunks.length; i += 16) {
    const batch = chunks.slice(i, i + 16).map((c) => `passage: ${c.title} ${c.heading} ${c.text}`);
    const out = (await embed(batch, { pooling: 'mean', normalize: true })).tolist() as number[][];
    vectors.push(...out.map(packVector));
  }
  return new Response(JSON.stringify({ model: EMBED_MODEL, chunks, vectors }), {
    headers: { 'Content-Type': 'application/json' },
  });
};
