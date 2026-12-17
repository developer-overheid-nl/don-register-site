import react from "@astrojs/react";
import inoxToolsRequestNanostores from "@inox-tools/request-nanostores";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  integrations: [
    react(),
    inoxToolsRequestNanostores(),
  ],
  vite: {
    ssr: {
      noExternal: [
        "@astrojs/react",
      ],
    },
  },
});
