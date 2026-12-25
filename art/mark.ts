import { red, sky } from "./harbour.ts";

/**
 * Four open books, one for each reading age, that meet as a Maltese cross. One
 * page of each book is in the shade. On a 64 by 64 grid.
 */
const MARK =
  `<path d="M32 32L13.5 2.5 32 14.5zM32 32L61.5 13.5 49.5 32zM32 32L50.5 61.5 32 49.5zM32 32L2.5 50.5 14.5 32z" fill="${red}"/>` +
  `<path d="M32 32L50.5 2.5 32 14.5zM32 32L61.5 50.5 49.5 32zM32 32L13.5 61.5 32 49.5zM32 32L2.5 13.5 14.5 32z" fill="#a82a26"/>`;

const frame = (view: string, body: string): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view}">${body}</svg>`;

/** Browser tabs can be dark, so the pages are lighter there. */
export const markSvg = (): string =>
  frame(
    "0 0 64 64",
    `<style>@media (prefers-color-scheme:dark){[fill="${red}"]{fill:#ff7a66}[fill="#a82a26"]{fill:${red}}}</style>${MARK}`,
  );

/** Phones cut their own shape out of the icon, so it needs room around it. */
export const phoneMarkSvg = (): string =>
  frame(
    "-22 -22 108 108",
    `<rect x="-22" y="-22" width="108" height="108" fill="${sky}"/>${MARK}`,
  );
