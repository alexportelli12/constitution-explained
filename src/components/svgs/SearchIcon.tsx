import { component$ } from "@qwik.dev/core";
import { BaseSvg, type BaseSvgProps } from "./BaseSvg";

export const SearchIcon = component$<BaseSvgProps>((props) => (
  <BaseSvg {...props}>
    <path d="M15.5 15.5L20 20M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13z" />
  </BaseSvg>
));
