import { component$ } from "@qwik.dev/core";
import { LEVELS } from "~/content";
import type { LevelId } from "~/models";

/** The same text at all four levels; the LevelSwitch on the page picks one. */
export const LevelText = component$<{ html: Record<LevelId, string> }>(
  ({ html }) => (
    <>
      {LEVELS.map((level) => (
        <div
          key={level.id}
          data-level={level.id}
          class="prose measure"
          dangerouslySetInnerHTML={html[level.id]}
        />
      ))}
    </>
  ),
);
