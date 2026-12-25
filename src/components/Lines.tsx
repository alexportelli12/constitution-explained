import { component$ } from "@qwik.dev/core";
import { LEVELS } from "~/content";
import type { LevelId } from "~/models";

/** One thing said in four ways; the reading level of the page picks one. */
export const Lines = component$<{ lines: Readonly<Record<LevelId, string>> }>(
  ({ lines }) => (
    <>
      {LEVELS.map(({ id }) => (
        <span key={id} data-level={id} class="block">
          {lines[id]}
        </span>
      ))}
    </>
  ),
);
