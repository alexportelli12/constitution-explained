import { component$ } from "@qwik.dev/core";
import { BaseSvg, type BaseSvgProps } from "./BaseSvg";

export const ThemeIcon = component$<BaseSvgProps>((props) => (
  <BaseSvg {...props}>
    <circle cx="12" cy="12" r="8" />
    <path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor" />
  </BaseSvg>
));
