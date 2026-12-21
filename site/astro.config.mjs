import { defineConfig } from "astro/config";
import svelte from "@astrojs/svelte";

export default defineConfig({
  site: "https://skills.nikhilpaleti.com",
  trailingSlash: "ignore",
  // mica's components are Svelte. Astro renders them to plain HTML.
  integrations: [svelte()],
  markdown: {
    shikiConfig: {
      themes: { light: "github-light", dark: "github-dark" },
    },
  },
});
