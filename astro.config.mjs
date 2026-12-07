// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';

// The Keystatic admin (/keystatic) only runs on your computer with `npm run dev`.
// The published site is plain static files, so it can be hosted anywhere for free.
const isDev = process.argv.includes('dev');

export default defineConfig({
  output: 'static',
  integrations: isDev ? [react(), keystatic()] : [],
});
