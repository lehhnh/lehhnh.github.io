// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  site: 'https://lehhnh.github.io',
  base: '/',
  trailingSlash: 'ignore',
  integrations: [mdx()],
});
