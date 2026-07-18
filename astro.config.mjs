import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { SITE_URL } from './src/consts.js';

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  build: {
    format: 'directory', // gera /pagina/index.html → URL /pagina/
  },
  integrations: [
    mdx(),
    sitemap({
      i18n: undefined,
      changefreq: 'weekly',
      priority: 0.7,
      // Páginas legais entram com prioridade menor.
      serialize(item) {
        if (!item) return undefined;
        if (item.url.includes('/politica-') || item.url.includes('/aviso-')) {
          item.priority = 0.3;
        } else if (item.url.endsWith('guiadanaildesigner.com.br/')) {
          item.priority = 1.0;
        }
        return item;
      },
    }),
  ],
});
