import { component$ } from "@qwik.dev/core";

/** One of the small square drawings in art/spots.ts, beside a heading. */
export const Spot = component$<{ name: string; class?: string }>((props) => (
  <img
    src={`/art/spot-${props.name}.svg`}
    alt=""
    width={96}
    height={96}
    class={props.class ?? "spot"}
    loading="lazy"
    decoding="async"
  />
));
