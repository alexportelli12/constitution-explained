import { gold, ink, light, red, sky } from "./harbour.ts";

/** An open book under a rising sun, on a 64 by 64 grid. */
const mark = (paper: string): string =>
  `<circle cx="32" cy="23" r="15" fill="${gold}"/>` +
  `<path d="M5 22Q22 21 32 31Q42 21 59 22V48Q43 48 32 57Q21 48 5 48Z" fill="${paper}" stroke="${paper}" stroke-width="5"/>` +
  `<path d="M2 28Q19 27 30 36V57Q18 49 2 50ZM62 28Q45 27 34 36V57Q46 49 62 50Z" fill="${ink}"/>` +
  `<path d="M5 19Q20 18 32 28Q44 18 59 19" fill="none" stroke="${red}" stroke-width="5"/>`;

const frame = (view: string, body: string): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view}">${body}</svg>`;

export const markSvg = (): string => frame("0 0 64 64", mark("#fff"));

/** Phones cut their own shape out of the icon, so it needs room around it. */
export const phoneMarkSvg = (): string =>
  frame(
    "-18 -18 100 100",
    `<rect x="-18" y="-18" width="100" height="100" fill="${sky}"/>${mark(light)}`,
  );
