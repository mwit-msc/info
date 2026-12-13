import { defineConfig } from 'astro/config';
import icon from 'astro-icon';

export default defineConfig({
  site: 'https://info.mwit.link',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [icon()],
});
