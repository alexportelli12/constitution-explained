import { component$ } from "@qwik.dev/core";
import { BaseSvg, type BaseSvgProps } from "./BaseSvg";

export const ContentsIcon = component$<BaseSvgProps>((props) => (
  <BaseSvg {...props}>
    <path d="M4 6h.01M4 12h.01M4 18h.01M9 6h11M9 12h11M9 18h11" />
  </BaseSvg>
));
