import { component$ } from "@qwik.dev/core";
import { BaseSvg, type BaseSvgProps } from "./BaseSvg";

export const PlayIcon = component$<BaseSvgProps>((props) => (
  <BaseSvg {...props}>
    <path d="M8.5 5.5v13l10-6.5z" />
  </BaseSvg>
));
