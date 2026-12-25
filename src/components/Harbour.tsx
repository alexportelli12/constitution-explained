import { component$ } from "@qwik.dev/core";
import { HOME_PICTURE } from "~/content";

/** From back to front. The ones that float never quite stand still. */
const PARTS = [
  { name: "stars", w: 1640, h: 330 },
  { name: "sun", w: 276, h: 276 },
  { name: "clouds", w: 1080, h: 140, floats: true },
  { name: "gulls", w: 150, h: 70, floats: true },
  { name: "far", w: 460, h: 250 },
  { name: "city", w: 925, h: 420 },
  { name: "sea", w: 1640, h: 152 },
  { name: "glints", w: 1640, h: 152, floats: true },
  { name: "glimmer", w: 1640, h: 152, floats: true },
  { name: "sails", w: 430, h: 120, floats: true },
  { name: "luzzu", w: 420, h: 184, floats: true },
  { name: "pears", w: 310, h: 270 },
  { name: "bush", w: 140, h: 180 },
];

/**
 * The harbour in parts that move against each other (see "scene" in the CSS).
 * In the footer it is decoration, and it moves only with the scroll.
 */
export const Harbour = component$<{ quiet?: boolean }>(({ quiet }) => (
  <div
    class="scene"
    role={quiet ? undefined : "img"}
    aria-label={quiet ? undefined : HOME_PICTURE}
  >
    {PARTS.map(({ name, w, h, floats }) => (
      <img
        key={name}
        src={`/art/home-${name}.svg`}
        alt=""
        width={w}
        height={h}
        loading={quiet ? "lazy" : undefined}
        class={[`part-${name}`, floats && !quiet && "floats"]}
      />
    ))}
  </div>
));
