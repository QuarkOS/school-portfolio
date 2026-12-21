import { copyFile, mkdir } from "node:fs/promises";
import { defineConfig } from "astro/config";

export default defineConfig({
  // Explicit static output: one HTML/CSS/JS/asset tree in dist/, no Node server.
  // Fits the HTL Abgabe and Portato static hosting at schoolportfolio.emilioschwaiger.com.
  output: "static",
  site: "https://schoolportfolio.emilioschwaiger.com",
  trailingSlash: "never",
  build: {
    format: "file",
    inlineStylesheets: "always",
  },
  integrations: [
    {
      name: "impressum-directory",
      hooks: {
        "astro:build:done": async ({ dir }) => {
          // python3 -m http.server serves /impressum/ from impressum/index.html
          // and 301s /impressum → /impressum/. Keep impressum.html too.
          await mkdir(new URL("impressum/", dir), { recursive: true });
          await copyFile(new URL("impressum.html", dir), new URL("impressum/index.html", dir));
        },
      },
    },
  ],
});
