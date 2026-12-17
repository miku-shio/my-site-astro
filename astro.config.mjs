import { defineConfig, fontProviders } from "astro/config";
import react from "@astrojs/react";

import relativeLinks from "astro-relative-links";

// https://astro.build/config
export default defineConfig({
  server: {
    open: true,
  },
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@use "/src/styles/_mixin.scss" as *;`,
        },
      },
    },
  },
  i18n: {
    locales: ["en", "ja"],
    defaultLocale: "en",
    routing: {
      prefixDefaultLocale: false,
    },
  },
  // Noto Sans is downloaded at build time and served from this site
  // (no requests to Google Fonts from visitors' browsers).
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Noto Sans",
      cssVariable: "--font-noto-sans",
      weights: [400, 700],
      styles: ["normal"],
      // No generic fallback here, so Japanese characters fall through to
      // Noto Sans JP (see font-family in global.scss).
      fallbacks: [],
    },
    {
      provider: fontProviders.google(),
      name: "Noto Sans JP",
      cssVariable: "--font-noto-sans-jp",
      weights: [400, 700],
      styles: ["normal"],
    },
  ],
  integrations: [react(), relativeLinks()],
});
