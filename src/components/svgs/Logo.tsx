import { component$ } from "@qwik.dev/core";

/**
 * The mark: four open books, one for each reading age, that meet as a Maltese
 * cross. The same shapes are in art/mark.ts for the browser tab and for phones.
 */
export const Logo = component$<{ class?: string }>((props) => (
  <svg
    class={["logo", props.class]}
    viewBox="0 0 64 64"
    width={34}
    height={34}
    aria-hidden="true"
    focusable="false"
  >
    <path d="M32 32L13.5 2.5 32 14.5zM32 32L61.5 13.5 49.5 32zM32 32L50.5 61.5 32 49.5zM32 32L2.5 50.5 14.5 32z" />
    <path
      class="logo-shade"
      d="M32 32L50.5 2.5 32 14.5zM32 32L61.5 50.5 49.5 32zM32 32L13.5 61.5 32 49.5zM32 32L2.5 13.5 14.5 32z"
    />
  </svg>
));
