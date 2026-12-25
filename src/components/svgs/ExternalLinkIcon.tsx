import { component$ } from "@qwik.dev/core";
import { BaseSvg, type BaseSvgProps } from "./BaseSvg";

export const ExternalLinkIcon = component$<BaseSvgProps>((props) => (
  <BaseSvg {...props}>
    <path d="M9 5H5v14h14v-4M13 5h6v6M19 5l-9 9" />
  </BaseSvg>
));
