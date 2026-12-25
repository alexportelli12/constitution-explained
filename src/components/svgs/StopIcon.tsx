import { component$ } from "@qwik.dev/core";
import { BaseSvg, type BaseSvgProps } from "./BaseSvg";

export const StopIcon = component$<BaseSvgProps>((props) => (
  <BaseSvg {...props}>
    <path d="M6.5 6.5h11v11h-11z" />
  </BaseSvg>
));
