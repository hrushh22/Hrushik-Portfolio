import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  integrations: [mdx()],
  site: 'https://hrushh22.github.io',
  base: '/Hrushik-Portfolio',
  output: 'static',
  build: {
    assets: 'assets',
  },
});
