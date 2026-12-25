import {
  blue,
  gold,
  ink,
  jade,
  light,
  red,
  sea,
  shade,
  sky,
  stone,
  sun,
} from "./harbour.ts";

/** Every pigment after dark: the same harbour by moonlight. */
const AFTER_DARK: Readonly<Record<string, string>> = {
  [sky]: "#0f2a42",
  [sun]: "#f3e7c4",
  "#fff": "#27475f",
  "#ffffff": "#a9bbc6",
  [light]: "#8fa6b5",
  [stone]: "#637f93",
  [shade]: "#3d5a70",
  [gold]: "#e3a83f",
  [red]: "#c4453d",
  "#a43031": "#8c2f30",
  "#ad2c2d": "#8c2f30",
  [blue]: "#1f6394",
  [sea]: "#0c6470",
  [jade]: "#14606f",
  "#0da6aa": "#10495f",
  "#67d9c9": "#3f93a0",
  [ink]: "#07192a",
};

/**
 * Goes inside a picture, so that one file serves both themes: a browser tells
 * an SVG image which colour scheme the page around it is using.
 */
export const NIGHT = `<style>.star{opacity:0}@media (prefers-color-scheme:dark){.star{opacity:.8}${Object.entries(
  AFTER_DARK,
)
  .map(
    ([day, night]) =>
      `[fill="${day}"]{fill:${night}}[stroke="${day}"]{stroke:${night}}`,
  )
  .join("")}[fill].lamp{fill:#ffd27a}}</style>`;
