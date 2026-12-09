import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import robotsTxt from "astro-robots-txt";

export default defineConfig({
  site: "https://example.com", // set your site URL.
  trailingSlash: "always",
  cacheDir: ".astro-cache",
  prefetch: { prefetchAll: true },
  integrations: [sitemap(), robotsTxt()],
  image: { layout: "constrained" },
});
