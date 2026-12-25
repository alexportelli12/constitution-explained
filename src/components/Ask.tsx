import { component$ } from "@qwik.dev/core";
import type { Question } from "~/models";
import { PlusIcon } from "./svgs";

/** Questions that open one at a time. */
export const Ask = component$<{ questions: readonly Question[] }>(
  ({ questions }) => (
    <div class="border-b border-rule">
      {questions.map((q) => (
        <details key={q.slug} name="asked" class="ask">
          <summary>
            <span>{q.question}</span>
            <PlusIcon />
          </summary>
          <div class="measure pe-10 pb-7">
            <p>{q.answer}</p>
            <p class="mt-3">
              <a href={`/questions/#${q.slug}`}>Where this answer comes from</a>
            </p>
          </div>
        </details>
      ))}
    </div>
  ),
);
