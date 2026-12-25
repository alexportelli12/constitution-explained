import { component$ } from "@qwik.dev/core";
import { BaseSvg, type BaseSvgProps } from "./BaseSvg";

export const MenuIcon = component$<BaseSvgProps>((props) => (
  <BaseSvg {...props}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </BaseSvg>
));
