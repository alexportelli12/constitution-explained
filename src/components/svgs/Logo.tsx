import { component$ } from "@qwik.dev/core";

/**
 * The mark: two open pages that make an M, under a sun. The same shapes are in
 * art/mark.ts for the browser tab and for phones.
 */
export const Logo = component$<{ class?: string }>((props) => (
  <svg
    class={["logo", props.class]}
    viewBox="4 5 56 50"
    width={36}
    height={32}
    aria-hidden="true"
    focusable="false"
  >
    <path d="M6 54V14l24 14v26zM58 54V14L34 28v26z" fill="currentColor" />
    <circle cx="32" cy="13" r="6.5" class="fill-mark" />
  </svg>
));
