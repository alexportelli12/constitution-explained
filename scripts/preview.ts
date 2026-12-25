/** Serves `dist/` as plain files. Redirects and headers live in firebase.json. */
import { preview } from "vite";

const server = await preview({
  configFile: false,
  appType: "mpa",
  build: { outDir: "dist" },
  preview: { port: Number(process.env.PORT ?? 4430) },
});
server.printUrls();
