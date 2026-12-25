import { component$ } from "@qwik.dev/core";
import { findChapter } from "~/content";
import { Picture } from "./Picture";

/** A chapter picture in a frame of any shape. It travels to the chapter page. */
export const Crop = component$<{
  chapter: string;
  class?: string;
  /** The words beside it already say what it shows. */
  quiet?: boolean;
  first?: boolean;
}>(({ chapter, class: shape, quiet, first }) => (
  <span class={["crop", shape, `[view-transition-name:chapter-${chapter}]`]}>
    <Picture
      name={`chapter-${chapter}`}
      alt={quiet ? "" : (findChapter(chapter)?.picture ?? "")}
      first={first}
    />
  </span>
));
