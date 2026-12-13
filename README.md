# info.mwit.link

Unofficial guide site for students of Mahidol Wittayanusorn School (MWIT): how to
take leave, get documents, book rooms and more. Thai only. Built by students; not
a school website.

All guides are Markdown files, so anyone can fix or add one without touching code.
Read [CONTRIBUTING.md](CONTRIBUTING.md) first.

## Run locally

Needs [Bun](https://bun.sh).

```sh
bun install
bun run dev      # http://127.0.0.1:4321
bun run build    # static site in dist/
bun run check    # type and content checks
```

## Layout

| Path | What |
|---|---|
| `src/content/topics/*.md` | Topics on the home page. A topic with no guides is hidden. |
| `src/content/guides/<topic>/*.md` | One guide per file. URL is `/<topic>/<file name>`. |
| `src/assets/photos/` | Topic photos. See its README for rules. |
| `src/components/TopicArt.astro` | Topic pictures (inline SVG). |
| `src/pages/index.astro` | Home page. Quick tasks and the featured box are set at the top. |
| `src/lib/site.ts` | Repo URL used by issue links. |

Search is built at build time into `/search.json` and runs in the browser.

Two opt-in extras run fully on the reader's device:

- Meaning-based search: `multilingual-e5-small` via transformers.js. The build embeds
  every guide section into `/search-vectors.json` (`src/pages/search-vectors.json.ts`,
  model cached in `.cache/`, about 120 MB on first build). The browser downloads the
  same model only after the reader ticks the box on `/search`.
- Ask (`/ask`): Gemma 2 2B through WebLLM on WebGPU, about 1.6 GB. It answers only from
  the 3 closest guides and always lists them. Readers can delete the model from the page.

## License

Code: MIT ([LICENSE](LICENSE)). Guide text: CC BY 4.0. Photos: not licensed for
reuse. Details in [LICENSE-CONTENT.md](LICENSE-CONTENT.md).
