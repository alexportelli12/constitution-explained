/**
 * Draws every picture on the site into `public/art/` and copies the fonts.
 * The pictures are code (see `art/`), so they are built and never committed.
 */
import fs from "node:fs";
import path from "node:path";
import { Resvg } from "@resvg/resvg-js";
import {
  markSvg,
  openSea,
  PANORAMA,
  panorama,
  phoneMarkSvg,
  plate,
  svg,
} from "../art/index.ts";
import { CHAPTERS } from "../src/content/chapters.ts";
import { ERAS } from "../src/content/eras.ts";
import "./build-content.ts";

const pub = path.resolve(import.meta.dirname, "../public");
const art = path.join(pub, "art");
fs.rmSync(art, { recursive: true, force: true });
fs.mkdirSync(art, { recursive: true });

const write = (file: string, data: string | Uint8Array) =>
  fs.writeFileSync(path.join(pub, file), data);
const png = (source: string, width: number) =>
  new Resvg(source, { fitTo: { mode: "width", value: width } })
    .render()
    .asPng();

const scene = panorama();
write("art/home.svg", svg(PANORAMA.width, PANORAMA.height, scene));
// Reason: on a phone the whole harbour would be a thin strip, so it gets the
// part with the dome and the boat.
write("art/home-narrow.svg", svg(720, PANORAMA.height, scene, 850));
write("art/overview.svg", svg(600, 400, plate("overview")));
write("art/missing.svg", svg(600, 400, openSea()));
for (const { id } of CHAPTERS) {
  write(`art/chapter-${id}.svg`, svg(600, 400, plate(id)));
}
ERAS.forEach(({ slug }, i) => {
  write(`art/${slug}.svg`, svg(600, 400, plate(`era-${i + 1}`)));
});

write("favicon.svg", markSvg());
write("apple-touch-icon.png", png(phoneMarkSvg(), 180));
write("icon-192.png", png(markSvg(), 192));
write("icon-512.png", png(markSvg(), 512));
write("icon-maskable.png", png(phoneMarkSvg(), 540));

const fonts = path.join(pub, "fonts");
fs.rmSync(fonts, { recursive: true, force: true });
fs.mkdirSync(fonts, { recursive: true });
for (const family of ["schibsted-grotesk", "source-serif-4"]) {
  for (const subset of ["latin", "latin-ext"]) {
    fs.copyFileSync(
      path.resolve(
        pub,
        `../node_modules/@fontsource-variable/${family}/files/${family}-${subset}-wght-normal.woff2`,
      ),
      path.join(fonts, `${family}-${subset}.woff2`),
    );
  }
}
console.log(`assets: ${fs.readdirSync(art).length} pictures, 4 fonts`);
