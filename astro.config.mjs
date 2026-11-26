import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://mansour-technologies.github.io',
  base: '/soufiane-assila-website-concept',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
