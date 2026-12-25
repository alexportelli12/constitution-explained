import { component$ } from "@qwik.dev/core";
import { findArticle } from "~/content";
import { LawText } from "./LawText";

const SAMPLES = [
  { id: "6", label: "The highest law" },
  { id: "36", label: "Your dignity" },
  { id: "116", label: "Challenging a law" },
];

/** Three short articles beside what they mean: the whole site in one look. */
export const LawAndMeaning = component$(() => (
  <div class="samples">
    <fieldset>
      <legend class="sr-only">Choose an article</legend>
      <div class="segments">
        {SAMPLES.map(({ id, label }, i) => (
          <label key={id}>
            <input
              type="radio"
              name="sample"
              value={id}
              checked={i === 0}
              class="sr-only"
            />
            {label}
          </label>
        ))}
      </div>
    </fieldset>
    {SAMPLES.map(({ id }) => {
      const article = findArticle(id);
      return (
        article && (
          <article
            key={id}
            data-sample={id}
            class="mt-6 grid overflow-hidden rounded-frame border border-rule lg:min-h-80 lg:grid-cols-[3fr_2fr]"
          >
            <div class="p-6 sm:p-10">
              <h3 class="label mb-4 tracking-normal text-soft">
                Article {id}: {article.heading}
              </h3>
              <LawText article={article} />
            </div>
            <div class="flex flex-col items-start justify-between gap-8 border-rule bg-wash p-6 max-lg:border-t sm:p-10 lg:border-s">
              <div>
                <p class="label mb-4">What it means</p>
                <p class="lead text-ink">{article.plain}</p>
              </div>
              <a href={`/articles/${id}/`} class="control">
                Open article {id}
              </a>
            </div>
          </article>
        )
      );
    })}
  </div>
));
