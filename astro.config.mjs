import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://coderuur.github.io',
  base: process.env.GITHUB_ACTIONS ? '/flasheagle' : '/',
  output: 'static',
  build: {
    assets: '_astro',
  },
});
