import { component$ } from "@qwik.dev/core";
import { LEVELS } from "~/content";
import type { LevelId } from "~/models";

/** Words a minute. The youngest texts are for reading aloud, which is slower. */
const PACE: Record<LevelId, number> = {
  "5-year-old": 120,
  "10-year-old": 150,
  "15-year-old": 200,
  citizen: 230,
};

export const ReadingTime = component$<{ html?: Record<LevelId, string> }>(
  ({ html }) => (
    <p class="label ms-auto max-sm:hidden">
      {LEVELS.map(({ id }) => {
        const words = html?.[id].replace(/<[^>]*>/g, " ").match(/\S+/g) ?? [];
        return (
          <span key={id} data-level={id}>
            {Math.max(1, Math.round(words.length / PACE[id]))} min
            {id === "5-year-old" && " to read aloud"}
          </span>
        );
      })}
    </p>
  ),
);
