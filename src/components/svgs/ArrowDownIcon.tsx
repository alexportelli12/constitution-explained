import { component$ } from "@qwik.dev/core";
import { BaseSvg, type BaseSvgProps } from "./BaseSvg";

export const ArrowDownIcon = component$<BaseSvgProps>((props) => (
  <BaseSvg {...props}>
    <path d="M12 5v14M6 13l6 6 6-6" />
  </BaseSvg>
));
