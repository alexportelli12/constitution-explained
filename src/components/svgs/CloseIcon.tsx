import { component$ } from "@qwik.dev/core";
import { BaseSvg, type BaseSvgProps } from "./BaseSvg";

export const CloseIcon = component$<BaseSvgProps>((props) => (
  <BaseSvg {...props}>
    <path d="M6 6l12 12M18 6L6 18" />
  </BaseSvg>
));
