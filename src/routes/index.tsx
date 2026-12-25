import { component$ } from "@qwik.dev/core";
import type { DocumentHead } from "@qwik.dev/router";
import {
  ArrowRightIcon,
  Harbour,
  LawAndMeaning,
  Picture,
  PlusIcon,
  SearchTrigger,
  Shelf,
  Voices,
} from "~/components";
import { ARTICLES, CONTENT, eraYears, ERAS, HOME_PICTURE } from "~/content";
import { pageHead } from "~/lib";

const ASKED_FIRST = [
  "can-the-police-search-my-home",
  "can-i-join-a-protest",
  "how-old-must-i-be-to-vote",
  "can-i-criticise-the-government",
  "what-can-i-do-if-my-rights-are-broken",
  "does-the-constitution-protect-the-environment",
];

export default component$(() => {
  const questions = ASKED_FIRST.flatMap(
    (slug) => CONTENT.questions.find((q) => q.slug === slug) ?? [],
  );
  return (
    <>
      <section class="harbour">
        <Harbour />
        <div class="harbour-text wrap pt-26 sm:pt-[clamp(7rem,15svh,9.5rem)]">
          <h1 class="max-w-[17ch] text-display leading-[0.98] tracking-[-0.05em]">
            The Constitution of Malta, in plain language
          </h1>
          <p class="lead mt-5 max-w-md text-ink sm:mt-6">
            Read all {ARTICLES.length} articles word for word, with a clear
            explanation beside each one.
          </p>
          <div class="mt-6 max-w-md sm:mt-7">
            <SearchTrigger large />
          </div>
        </div>
        <label class="control absolute right-5 bottom-4 min-h-9 bg-ground/85 text-sm motion-reduce:hidden">
          <input type="checkbox" class="still" /> Pause motion
        </label>
      </section>

      <section class="deep" aria-labelledby="beside">
        <div class="night">
          <LawAndMeaning />
        </div>
      </section>

      <section class="sheet pt-20 sm:pt-28" aria-labelledby="chapters">
        <Shelf />
      </section>

      <section class="mt-20 sm:mt-28">
        <Voices />
      </section>

      <section class="wrap pt-24 sm:pt-36" aria-labelledby="history">
        <div class="index grid items-center gap-x-20 gap-y-10 lg:grid-cols-[6fr_7fr]">
          <div>
            <h2 id="history" class="text-title">
              From colony to republic
            </h2>
            <ol class="mt-8 border-b border-rule">
              {ERAS.map((era, i) => (
                <li key={era.slug} class="border-t border-rule">
                  <a
                    href={`/history/#${era.slug}`}
                    class="plain-link block py-4"
                  >
                    <span class="label block">{eraYears(i)}</span>
                    <strong class="plain-title text-[1.1875rem] tracking-tight">
                      {era.title}
                    </strong>
                  </a>
                </li>
              ))}
            </ol>
          </div>
          <div
            class="preview rise grid overflow-clip rounded-frame"
            aria-hidden="true"
          >
            {ERAS.map(({ slug }) => (
              <Picture key={slug} name={slug} alt="" />
            ))}
          </div>
        </div>
      </section>

      <section
        class="wrap grid gap-x-20 gap-y-8 pt-24 sm:pt-36 lg:grid-cols-[6fr_7fr]"
        aria-labelledby="questions"
      >
        <div class="self-start lg:sticky lg:top-28">
          <h2 id="questions" class="text-title">
            Questions people ask
          </h2>
          <p class="lead mt-4 max-w-sm">
            Everyday situations, answered from the articles.
          </p>
          <a href="/questions/" class="control mt-6">
            See all {CONTENT.questions.length} questions
            <ArrowRightIcon width={18} height={18} />
          </a>
        </div>
        <div class="border-b border-rule">
          {questions.map((q) => (
            <details key={q.slug} name="asked" class="ask">
              <summary>
                {q.question}
                <PlusIcon />
              </summary>
              <div class="pe-10 pb-7">
                <p>{q.answer}</p>
                <p class="mt-3">
                  <a href={`/questions/#${q.slug}`}>
                    See the articles behind this answer
                  </a>
                </p>
              </div>
            </details>
          ))}
        </div>
      </section>
    </>
  );
});

export const head: DocumentHead = () =>
  pageHead({
    path: "/",
    title: "Constitution of Malta, explained for everyone",
    description:
      "Read every article of the Constitution of Malta word for word, next to a plain explanation for children, teenagers and adults. Free and independent.",
    social: "home",
    socialAlt: HOME_PICTURE,
    markdown: "/llms.txt",
  });
