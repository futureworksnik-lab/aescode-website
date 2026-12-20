// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

import { site, writeIndexNowKey } from './scripts/indexnow-shared.mjs';
export default defineConfig({
  site,
  integrations: [react(), { name: 'indexnow-key', hooks: { 'astro:build:done': writeIndexNowKey } }],
  vite: {
    plugins: [tailwindcss()]
  }
});
