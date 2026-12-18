import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://skills.nikhilpaleti.com",
  trailingSlash: "ignore",
  markdown: {
    shikiConfig: {
      themes: { light: "github-light", dark: "github-dark" },
    },
  },
});
