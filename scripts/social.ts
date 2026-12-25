/** Social cards (1200 × 630) with the pictures, colours and letters of the site. */
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { Resvg } from "@resvg/resvg-js";
import { gull, ink, markSvg, PANORAMA, rect, sky } from "../art/index.ts";
import { escapeHtml } from "../src/lib/links.ts";

const WIDTH = 1200;
const HEIGHT = 630;
const SOFT = "#5a6d7b";
const FAMILY = "Mona Sans";

const { decompress } = createRequire(import.meta.url)("wawoff2") as {
  decompress(font: Uint8Array): Promise<Uint8Array>;
};

/** The renderer cannot read woff2, so the letters are unpacked first. */
export const unpackFont = async (folder: string): Promise<string> => {
  fs.mkdirSync(folder, { recursive: true });
  const source = path.resolve(
    import.meta.dirname,
    "../node_modules/@fontsource/mona-sans/files/mona-sans-latin-600-normal.woff2",
  );
  const target = path.join(folder, "display.ttf");
  fs.writeFileSync(target, await decompress(fs.readFileSync(source)));
  return target;
};

/** The unpacked font has these; any other letter would come out as a box. */
const HAS_LETTERS =
  /^[\u0020-\u00ff\u2013\u2014\u2018\u2019\u201c\u201d\u2026]*$/;

export const cardPainter = (fontFile: string) => {
  const font = {
    fontFiles: [fontFile],
    loadSystemFonts: false,
    defaultFontFamily: FAMILY,
  };
  const text = (
    x: number,
    y: number,
    size: number,
    fill: string,
    words: string,
  ) => {
    if (!HAS_LETTERS.test(words)) throw new Error(`Letters missing: ${words}`);
    return `<text x="${x}" y="${y}" font-size="${size}" font-weight="600" letter-spacing="${-0.025 * size}" fill="${fill}" font-family="${FAMILY}">${escapeHtml(words)}</text>`;
  };
  const widths = new Map<string, number>();
  const measure = (word: string): number => {
    const known = widths.get(word);
    if (known !== undefined) return known;
    const probe = new Resvg(
      `<svg xmlns="http://www.w3.org/2000/svg" width="3000" height="200">${text(0, 100, 100, "#000", word)}</svg>`,
      { font },
    );
    const width = (probe.getBBox()?.width ?? word.length * 55) + 22;
    widths.set(word, width);
    return width;
  };
  const wrap = (words: string, size: number, width: number): string[] => {
    const lines: string[] = [];
    let line = "";
    let used = 0;
    for (const word of words.split(" ")) {
      const next = (measure(word) * size) / 100;
      if (line && used + next > width) {
        lines.push(line);
        line = word;
        used = next;
      } else {
        line = line ? `${line} ${word}` : word;
        used += next;
      }
    }
    return [...lines, line];
  };
  /** The same number of lines, but as even as they can be. */
  const even = (words: string, size: number, width: number): string[] => {
    const widest = Math.max(
      ...words.split(" ").map((word) => (measure(word) * size) / 100),
    );
    let lines = wrap(words, size, width);
    for (let narrow = width - 10; narrow >= widest; narrow -= 10) {
      const next = wrap(words, size, narrow);
      if (next.length > lines.length) break;
      lines = next;
    }
    return lines;
  };
  /**
   * The largest size at which the words fit the box, or one a little smaller
   * when that saves a line.
   */
  const fit = (
    words: string,
    width: number,
    height: number,
    largest: number,
  ) => {
    let best: { size: number; lines: string[] } | undefined;
    for (let size = largest; size > 40; size -= 4) {
      if (best && size < best.size * 0.84) break;
      const lines = wrap(words, size, width);
      const widest = Math.max(
        ...words.split(" ").map((w) => (measure(w) * size) / 100),
      );
      const fits = lines.length * size * 1.08 <= height && widest <= width;
      if (fits && (!best || lines.length < best.lines.length))
        best = { size, lines };
    }
    const size = best?.size ?? 40;
    return { size, lines: even(words, size, width) };
  };
  const block = (
    words: string,
    x: number,
    y: number,
    w: number,
    h: number,
    big: number,
    fill: string,
  ) => {
    const { size, lines } = fit(words, w, h, big);
    return {
      svg: lines
        .map((l, i) => text(x, y + size * 0.8 + i * size * 1.08, size, fill, l))
        .join(""),
      height: lines.length * size * 1.08,
    };
  };
  const render = (body: string): Uint8Array =>
    new Resvg(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">${rect(0, 0, WIDTH, HEIGHT, sky)}${body}</svg>`,
      { font },
    )
      .render()
      .asPng();
  /** The drawing alone: no frame, and no birds flying through the title. */
  const inside = (svg: string): string =>
    svg
      .replace(/^<svg[^>]*>/, "")
      .replace(/<style>.*?<\/style>/, "")
      .replace(/<\/svg>\s*$/, "")
      .replaceAll(gull, "");
  const brand = (x: number, y: number): string =>
    `<g transform="translate(${x} ${y}) scale(0.72)">${inside(markSvg())}</g>` +
    text(x + 60, y + 34, 28, ink, "Constitution of Malta");

  return {
    /** A title on the open sky of a wide picture, like a chapter's poster. */
    page(wide: string, title: string, over = ""): Uint8Array {
      const scale = 1.1;
      return render(
        `<g transform="translate(${WIDTH + 50 - 1600 * scale} ${HEIGHT - 400 * scale}) scale(${scale})">${inside(wide)}</g>` +
          brand(64, 48) +
          (over ? text(64, 176, 32, SOFT, over) : "") +
          block(title, 64, over ? 198 : 156, 540, 280, 76, ink).svg,
      );
    },
    /** The home page: its title in the sky over the whole harbour. */
    home(svg: string, title: string): Uint8Array {
      const scale = WIDTH / PANORAMA.width;
      return render(
        `<g transform="translate(0 ${HEIGHT - PANORAMA.height * scale}) scale(${scale})">${inside(svg)}</g>` +
          brand(64, 48) +
          block(title, 64, 124, 640, 250, 76, ink).svg,
      );
    },
  };
};
