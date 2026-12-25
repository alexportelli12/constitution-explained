import { component$ } from "@qwik.dev/core";
import type { DocumentHead } from "@qwik.dev/router";
import {
  ArrowRightIcon,
  Ask,
  Harbour,
  LawAndMeaning,
  LevelSwitch,
  Lines,
  Picture,
  SearchTrigger,
  Shelf,
  Voices,
} from "~/components";
import { CONTENT, eraYears, ERAS, HOME_PICTURE, WELCOME } from "~/content";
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
    <div class="levels">
      <section class="harbour">
        <Harbour />
        <div class="harbour-text wrap pt-26 sm:pt-[clamp(6.5rem,14svh,9rem)]">
          <h1 class="max-w-[17ch] text-display leading-[0.98] tracking-[-0.05em]">
            The Constitution of Malta, in plain language
          </h1>
          <div class="mt-6 sm:mt-8">
            <LevelSwitch label="Who is reading?" />
          </div>
          <p class="lead mt-5 max-w-lg text-ink">
            <Lines lines={WELCOME} />
          </p>
          <p class="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href="/overview/" class="control control-main min-h-12">
              Start reading
              <ArrowRightIcon width={18} height={18} />
            </a>
            <a href="#chapters" class="py-2 text-ink max-sm:hidden">
              Choose a chapter
            </a>
          </p>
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

      <section class="sheet pt-20 sm:pt-28" aria-labelledby="questions">
        <div class="wrap grid grid-cols-1 gap-x-20 gap-y-8 lg:grid-cols-[6fr_7fr]">
          <div class="self-start lg:sticky lg:top-28">
            <h2 id="questions" class="text-title">
              What do you want to know?
            </h2>
            <p class="lead mt-4 max-w-sm">
              Real questions from everyday life, with short answers.
            </p>
            <div class="mt-7 max-w-md">
              <SearchTrigger large />
            </div>
            <a href="/questions/" class="mt-5 inline-block py-1.5">
              See all {CONTENT.questions.length} questions
            </a>
          </div>
          <Ask questions={questions} />
        </div>
      </section>

      <section class="pt-24 sm:pt-36" aria-labelledby="chapters">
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
                <li key={era.slug} class="line row">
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
    </div>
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
