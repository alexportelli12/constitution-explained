import { component$ } from "@qwik.dev/core";
import { BaseSvg, type BaseSvgProps } from "./BaseSvg";

export const PauseIcon = component$<BaseSvgProps>((props) => (
  <BaseSvg {...props}>
    <path d="M9 6v12M15 6v12" />
  </BaseSvg>
));
