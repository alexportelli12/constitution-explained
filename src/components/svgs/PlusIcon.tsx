import { component$ } from "@qwik.dev/core";
import { BaseSvg, type BaseSvgProps } from "./BaseSvg";

export const PlusIcon = component$<BaseSvgProps>((props) => (
  <BaseSvg {...props}>
    <path d="M12 5v14M5 12h14" />
  </BaseSvg>
));
