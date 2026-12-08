import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://figurinhacomsom-fonck.vercel.app',
  output: 'static',
  compressHTML: true,
  build: {
    inlineStylesheets: 'always',
  },
});
