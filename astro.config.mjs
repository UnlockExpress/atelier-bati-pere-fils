// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://serrurerieatelierbati.fr',
  // Conserve les URLs actuelles en .html (GitHub Pages ne gère pas les redirections 301)
  build: { format: 'file' },
  trailingSlash: 'never',
});
