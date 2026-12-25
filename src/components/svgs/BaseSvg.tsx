import { component$, Slot } from "@qwik.dev/core";

export interface BaseSvgProps {
  class?: string;
  width?: string | number;
  height?: string | number;
  color?: string;
  strokeWidth?: number;
  viewBox?: string;
}

/** Icons are decoration here: the text beside them says what they mean. */
export const BaseSvg = component$<BaseSvgProps>((props) => (
  <svg
    class={props.class}
    width={props.width ?? 24}
    height={props.height ?? 24}
    viewBox={props.viewBox ?? "0 0 24 24"}
    fill="none"
    stroke={props.color ?? "currentColor"}
    stroke-width={props.strokeWidth ?? 1.75}
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <Slot />
  </svg>
));
