import { component$ } from "@qwik.dev/core";
import { findArticle } from "~/content";
import { linkPhrases, type Part } from "~/lib";

/** Article 6: the words of the law, and the words that explain them. */
const PAIRS = [
  [
    "if any other law is inconsistent with this Constitution",
    "If another law clashes with it",
  ],
  ["this Constitution shall prevail", "the Constitution wins"],
  [
    "the other law shall, to the extent of the inconsistency, be void",
    "the clashing part of the other law has no effect",
  ],
] as const;

const Parts = component$<{ parts: readonly Part[] }>(({ parts }) => (
  <>
    {parts.map(({ text, pair }) =>
      pair ? (
        <mark key={text} data-pair={pair}>
          {text}
        </mark>
      ) : (
        text
      ),
    )}
  </>
));

/** One article beside its meaning: matching words light up as you scroll. */
export const LawAndMeaning = component$(() => {
  const article = findArticle("6");
  if (!article) return null;
  const law = article.lines.map(({ text }) => text).join(" ");
  return (
    <div class="pairs">
      <div class="pairs-frame wrap flex flex-col justify-center py-16 pt-24 lg:pt-28">
        <h2 id="beside" class="max-w-[14ch] text-title">
          Legal words, made simple
        </h2>
        <div class="mt-8 grid gap-x-20 gap-y-7 lg:mt-14 lg:grid-cols-[5fr_7fr]">
          <div>
            <h3 class="label mb-3 font-medium text-soft">What the law says</h3>
            <p class="font-law text-[clamp(1.0625rem,0.95rem+0.4vw,1.25rem)] leading-[1.55] text-soft">
              <Parts
                parts={linkPhrases(
                  law,
                  PAIRS.map(([a]) => a),
                )}
              />
            </p>
          </div>
          <div>
            <h3 class="label mb-3 font-medium text-soft">What it means</h3>
            <p class="text-[clamp(1.375rem,0.9rem+2vw,2.375rem)] leading-[1.3] font-medium tracking-[-0.025em] text-soft">
              <Parts
                parts={linkPhrases(
                  article.plain,
                  PAIRS.map(([, b]) => b),
                )}
              />
            </p>
            <p class="mt-6 text-[0.9375rem]">
              From <a href="/articles/6/">article 6</a>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
});
