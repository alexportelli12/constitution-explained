/**
 * Draws every picture on the site into `public/art/` and copies the fonts.
 * The pictures are code (see `art/`), so they are built and never committed.
 */
import fs from "node:fs";
import path from "node:path";
import { Resvg } from "@resvg/resvg-js";
import {
  BANNER,
  banner,
  LAYERS,
  markSvg,
  NIGHT,
  openSea,
  PANORAMA,
  panorama,
  phoneMarkSvg,
  plate,
  spot,
  SPOTS,
  svg,
} from "../art/index.ts";
import { CHAPTERS } from "../src/content/chapters.ts";
import { ERAS } from "../src/content/eras.ts";
import "./build-content.ts";
import { VOICE_DIR } from "./voices.ts";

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

/** A picture for the page: it also knows its night colours. */
const picture = (name: string, w: number, h: number, body: string) =>
  write(`art/${name}.svg`, svg(w, h, NIGHT + body));

for (const [name, { box, draw }] of Object.entries(LAYERS)) {
  const [x, y, w, h] = box;
  picture(
    `home-${name}`,
    w,
    h,
    `<g transform="translate(${-x} ${-y})">${draw()}</g>`,
  );
}
picture("home", PANORAMA.width, PANORAMA.height, panorama());
picture("missing", 600, 400, openSea());
const plates = [
  ["overview", "overview"],
  ...CHAPTERS.map(({ id }) => [`chapter-${id}`, id]),
  ...ERAS.map(({ slug }, i) => [slug, `era-${i + 1}`]),
] as const;
for (const [name = "", key = ""] of plates) {
  picture(name, 600, 400, plate(key));
  picture(`${name}-wide`, BANNER.width, BANNER.height, banner(key));
}

for (const name of SPOTS) picture(`spot-${name}`, 200, 200, spot(name));

write("favicon.svg", markSvg());
write("apple-touch-icon.png", png(phoneMarkSvg(), 180));
write("icon-192.png", png(markSvg(), 192));
write("icon-512.png", png(markSvg(), 512));
write("icon-maskable.png", png(phoneMarkSvg(), 540));

const fonts = path.join(pub, "fonts");
fs.rmSync(fonts, { recursive: true, force: true });
fs.mkdirSync(fonts, { recursive: true });
for (const family of ["mona-sans", "source-serif-4"]) {
  for (const subset of ["latin", "latin-ext"]) {
    fs.copyFileSync(
      path.resolve(
        pub,
        `../node_modules/@fontsource-variable/${family}/files/${family}-${subset}-${family === "mona-sans" ? "wdth" : "wght"}-normal.woff2`,
      ),
      path.join(fonts, `${family}-${subset}.woff2`),
    );
  }
}
fs.cpSync(VOICE_DIR, path.join(pub, "voice"), {
  recursive: true,
  filter: (file) => !file.endsWith(".json"),
});
console.log(`assets: ${fs.readdirSync(art).length} pictures, 4 fonts`);
