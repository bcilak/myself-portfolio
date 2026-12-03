import { defineConfig } from "astro/config";

// format "file": /projects/x.html üretir; Cloudflare bunu eski sitedeki gibi
// sonunda eğik çizgi olmadan (/projects/x) sunar.
export default defineConfig({
  site: "https://bariscilak.dev",
  trailingSlash: "never",
  build: { format: "file" },
});
