// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://concierge-4u.com",
  integrations: [sitemap()],
  build: {
    inlineStylesheets: "never",
  },
});
