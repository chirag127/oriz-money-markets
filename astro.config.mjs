// @ts-check
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

const site = new URL('./site', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');

// Static output under /money/markets/ on oriz.in.
export default defineConfig({
  site: 'https://oriz.in',
  srcDir: './site',
  outDir: './site/out',
  publicDir: './site/public',
  output: 'static',
  trailingSlash: 'always',
  integrations: [react()],
  build: { format: 'directory', assets: 'money/markets/_astro' },
  vite: { plugins: [tailwindcss()], resolve: { alias: { '@': site } } },
});
