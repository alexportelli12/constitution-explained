import { component$ } from "@qwik.dev/core";
import { BaseSvg, type BaseSvgProps } from "./BaseSvg";

export const ArrowRightIcon = component$<BaseSvgProps>((props) => (
  <BaseSvg {...props}>
    <path d="M4 12h15M13 6l6 6-6 6" />
  </BaseSvg>
));
