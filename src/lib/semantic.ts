// Browser side of meaning-based search. Everything runs on the device: the
// model downloads once from Hugging Face, then the browser caches it.
import { EMBED_DIMS, EMBED_DTYPE, EMBED_MODEL } from './embed';

export type Chunk = { url: string; title: string; topic: string; heading: string; text: string };
export type Hit = Chunk & { score: number };

export const SEMANTIC_KEY = 'info.semantic';
export const semanticOn = () => localStorage.getItem(SEMANTIC_KEY) === '1';

type Index = { chunks: Chunk[]; vecs: Float32Array[] };
let index: Promise<Index> | null = null;
let embedder: Promise<(q: string) => Promise<Float32Array>> | null = null;

function loadIndex(): Promise<Index> {
  index ??= fetch('/search-vectors.json')
    .then((r) => r.json())
    .then((d: { chunks: Chunk[]; vectors: string[] }) => ({
      chunks: d.chunks,
      vecs: d.vectors.map((b64) => {
        const bytes = Int8Array.from(atob(b64), (c) => (c.charCodeAt(0) << 24) >> 24);
        const v = new Float32Array(EMBED_DIMS);
        for (let i = 0; i < EMBED_DIMS; i++) v[i] = bytes[i] / 127;
        return v;
      }),
    }));
  return index;
}

/** Loads the query model. `onProgress` gets 0 to 1 while files download. */
export function loadEmbedder(onProgress?: (p: number, loaded: number, total: number) => void) {
  embedder ??= (async () => {
    const { pipeline, env } = await import('@huggingface/transformers');
    env.allowLocalModels = false;
    const files = new Map<string, [number, number]>();
    const pipe = await pipeline('feature-extraction', EMBED_MODEL, {
      dtype: EMBED_DTYPE,
      progress_callback: (e: { status: string; file?: string; loaded?: number; total?: number }) => {
        if (e.status === 'progress' && e.file && e.total) {
          files.set(e.file, [e.loaded ?? 0, e.total]);
          let done = 0, all = 0;
          for (const [l, t] of files.values()) { done += l; all += t; }
          onProgress?.(all ? done / all : 0, done, all);
        }
      },
    });
    onProgress?.(1, 0, 0);
    return async (q: string) => {
      const out = await pipe(`query: ${q}`, { pooling: 'mean', normalize: true });
      return out.data as Float32Array;
    };
  })();
  return embedder;
}

/** Passages ranked by meaning. */
export async function semanticSearch(q: string, limit = 20): Promise<Hit[]> {
  const [{ chunks, vecs }, embed] = await Promise.all([loadIndex(), loadEmbedder()]);
  const qv = await embed(q);
  return chunks
    .map((c, i) => {
      let s = 0;
      const v = vecs[i];
      for (let d = 0; d < EMBED_DIMS; d++) s += v[d] * qv[d];
      return { ...c, score: s };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
