import { defineConfig } from "astro/config";
import vue from "@astrojs/vue";

// Static marketing + docs site; no adapter needed (deployable to any static host).
export default defineConfig({
  site: "https://plugin.quartal.com",
  // Astro 7 defaults to `'jsx'`, which drops whitespace around newline-separated inline elements
  // (prose like `…a dynamic <a>Astro</a> site`). Keep the HTML-spec-aware compression.
  compressHTML: true,
  integrations: [
    vue({
      // Installs the router the @quartal/ui-core navigation needs in every Vue island.
      appEntrypoint: "/src/vueApp.ts",
      template: {
        compilerOptions: {
          // <qrtl-editor> & co. from code.quartal.com are web components, not Vue components.
          isCustomElement: (tag) => tag.startsWith("qrtl-"),
        },
      },
    }),
  ],
});
