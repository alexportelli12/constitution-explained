import { component$ } from "@qwik.dev/core";
import { BaseSvg, type BaseSvgProps } from "./BaseSvg";

export const CheckIcon = component$<BaseSvgProps>((props) => (
  <BaseSvg {...props}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </BaseSvg>
));
