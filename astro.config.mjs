import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://mangoneuroconsulting.com',
  output: 'static',
  trailingSlash: 'never',
  compressHTML: true,
});
