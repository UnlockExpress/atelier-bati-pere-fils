// @ts-check
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://serrurerieatelierbati.fr",
  // GitHub Pages sert /pages/devis depuis devis.html : les URLs restent sans slash final
  // et les anciennes adresses en .html continuent de fonctionner.
  build: { format: "file" },
  trailingSlash: "never",
});
