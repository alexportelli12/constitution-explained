import { component$ } from "@qwik.dev/core";
import { findArticle } from "~/content";
import { linkPhrases, type Part } from "~/lib";
import { ArrowRightIcon } from "./svgs";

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
        <h2 id="beside" class="max-w-[18ch] text-title">
          The law, and what it means
        </h2>
        <div class="mt-8 grid gap-x-20 gap-y-7 lg:mt-14 lg:grid-cols-[7fr_5fr]">
          <div>
            <h3 class="label mb-3 font-medium text-soft">
              Article 6, word for word
            </h3>
            <p class="font-law text-[clamp(1.1875rem,0.9rem+1.15vw,1.875rem)] leading-[1.42] text-soft">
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
            <p class="text-[clamp(1.125rem,0.95rem+0.7vw,1.5rem)] leading-[1.45] tracking-tight text-soft">
              <Parts
                parts={linkPhrases(
                  article.plain,
                  PAIRS.map(([, b]) => b),
                )}
              />
            </p>
            <a href="/articles/6/" class="control mt-7 bg-transparent">
              Open article 6 <ArrowRightIcon width={18} height={18} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
});
