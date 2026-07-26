// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://eulerzyx.cc.cd',
  output: 'static',
  trailingSlash: 'never',
  prefetch: true,
  integrations: [sitemap()],
});
