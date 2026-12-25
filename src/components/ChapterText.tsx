import { component$ } from "@qwik.dev/core";
import { CONTENT, LEVELS } from "~/content";
import type { LevelId } from "~/models";

/** What a chapter says, at one level or at all four. */
export const ChapterText = component$<{ chapter: string; only?: LevelId }>(
  ({ chapter, only }) => (
    <>
      {LEVELS.filter((level) => !only || level.id === only).map((level) => (
        <div
          key={level.id}
          data-level={level.id}
          class="prose"
          dangerouslySetInnerHTML={CONTENT.explain[chapter]?.[level.id] ?? ""}
        />
      ))}
    </>
  ),
);
