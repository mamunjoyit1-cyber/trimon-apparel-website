import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Change `site` to the real domain when it is ready.
export default defineConfig({
  // Local/default: root of a domain. GitHub Pages sets SITE_URL and BASE_PATH in the workflow.
  site: process.env.SITE_URL || 'https://trimonapparel.com',
  base: process.env.BASE_PATH || '/',
  output: 'static',
  trailingSlash: 'always',
  vite: { plugins: [tailwindcss()] },
});
