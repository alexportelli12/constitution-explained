import { component$ } from "@qwik.dev/core";
import { CHAPTER_NOTES, CONTENT, LEVELS } from "~/content";
import type { LevelId } from "~/models";
import { Note } from "./Note";

/** What a chapter says, at one level or at all four, with a correction if it needs one. */
export const ChapterText = component$<{ chapter: string; only?: LevelId }>(
  ({ chapter, only }) => {
    const note = CHAPTER_NOTES[chapter];
    return (
      <>
        {LEVELS.filter((level) => !only || level.id === only).map((level) => (
          <div key={level.id} data-level={level.id}>
            <div
              class="prose measure"
              dangerouslySetInnerHTML={
                CONTENT.explain[chapter]?.[level.id] ?? ""
              }
            />
            {note && (note.level ?? level.id) === level.id && (
              <div class="mt-6">
                <Note>
                  <strong>Take care: </strong>
                  {note.text} See{" "}
                  <a href={`/articles/${note.article}/`}>
                    article {note.article}
                  </a>
                  .
                </Note>
              </div>
            )}
          </div>
        ))}
      </>
    );
  },
);
