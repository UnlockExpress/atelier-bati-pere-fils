// @ts-check
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  // Barre d'audit de dev ("Use the Image component") : les images sont optimisées par scripts/responsive-images.mjs
  devToolbar: { enabled: false },
  site: "https://serrurerieatelierbati.fr",
  // GitHub Pages sert /pages/devis depuis devis.html : les URLs restent sans slash final
  // et les anciennes adresses en .html continuent de fonctionner.
  build: { format: "file" },
  trailingSlash: "never",
});
