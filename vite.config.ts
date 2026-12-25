import { qwikVite } from "@qwik.dev/core/optimizer";
import { qwikRouter } from "@qwik.dev/router/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    qwikRouter({ trailingSlash: true }),
    // Reason: the styles go inside each page. A separate file makes the parser
    // stop at the first inline script until it arrives, and browsers then
    // sometimes paint the header alone before the rest of the page.
    qwikVite({ optimizerOptions: { inlineStylesUpToBytes: 40_000 } }),
    tailwindcss(),
  ],
  resolve: { alias: { "~": "/src" } },
});
