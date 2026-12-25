import { component$, Slot } from "@qwik.dev/core";
import { LevelSwitch } from "./LevelSwitch";

/** Stays under the header, so the level can change in the middle of a text. */
export const LevelBar = component$(() => (
  <div class="level-bar no-print -mx-5 flex flex-wrap items-center justify-between gap-3 px-5 py-3 lg:-mx-3 lg:px-3">
    <LevelSwitch />
    <Slot />
  </div>
));
