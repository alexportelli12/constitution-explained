import { ink, light, red, sky } from "./harbour.ts";

/**
 * Two open pages that make an M, under a sun. The three shapes also make a
 * person with raised arms. On a 64 by 64 grid.
 */
const mark = (pages: string): string =>
  `<path d="M6 54V14l24 14v26zM58 54V14L34 28v26z" fill="${pages}"/>` +
  `<circle cx="32" cy="13" r="6.5" fill="${red}"/>`;

const frame = (view: string, body: string): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view}">${body}</svg>`;

/** Browser tabs can be dark, so the pages change colour with them. */
export const markSvg = (): string =>
  frame(
    "0 0 64 64",
    `<style>@media (prefers-color-scheme:dark){[fill="${ink}"]{fill:${light}}}</style>${mark(ink)}`,
  );

/** Phones cut their own shape out of the icon, so it needs room around it. */
export const phoneMarkSvg = (): string =>
  frame(
    "-22 -20 108 108",
    `<rect x="-22" y="-20" width="108" height="108" fill="${sky}"/>${mark(ink)}`,
  );
