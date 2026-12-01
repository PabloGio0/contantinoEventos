import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";
import skipOriginals from "./integrations/skip-originals.mjs";

// `site` debe coincidir con SITE.url en src/config/site.ts.
// Cuando se compre el dominio propio, cambiarlo en ambos lugares.
export default defineConfig({
  site: "https://constantino-eventos.pages.dev",
  integrations: [tailwind(), sitemap(), skipOriginals()],
  build: {
    inlineStylesheets: "auto",
  },
  server: {
    host: true,
  },
});
