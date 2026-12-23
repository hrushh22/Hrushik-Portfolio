import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';

// Defaults build the GitHub Pages copy at hrushh22.github.io/Hrushik-Portfolio.
// Cloudflare Pages overrides these so the same source builds at a domain root.
const site = process.env.PUBLIC_SITE ?? 'https://hrushh22.github.io';
const base = process.env.PUBLIC_BASE ?? '/Hrushik-Portfolio';

export default defineConfig({
  integrations: [mdx(), react()],
  site,
  base,
  output: 'static',
  build: {
    assets: 'assets',
  },
});
