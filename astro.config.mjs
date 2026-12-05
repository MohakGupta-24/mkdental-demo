import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://mkdental-demo.bay19studio.tech',
  output: 'static',
  trailingSlash: 'always',
  redirects: { '/preview/colours/': '/preview/concepts/' },
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
