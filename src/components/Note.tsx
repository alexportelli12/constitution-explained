import { component$, Slot } from "@qwik.dev/core";

/** Tells the reader that something on the page needs care. */
export const Note = component$(() => (
  <p class="measure rounded-control border border-note-rule bg-note px-4 py-3 text-[0.9375rem] leading-relaxed">
    <Slot />
  </p>
));
