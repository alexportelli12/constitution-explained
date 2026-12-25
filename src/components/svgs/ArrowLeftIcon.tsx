import { component$ } from "@qwik.dev/core";
import { BaseSvg, type BaseSvgProps } from "./BaseSvg";

export const ArrowLeftIcon = component$<BaseSvgProps>((props) => (
  <BaseSvg {...props}>
    <path d="M20 12H5M11 6l-6 6 6 6" />
  </BaseSvg>
));
