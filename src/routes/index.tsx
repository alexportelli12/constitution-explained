import { component$ } from "@qwik.dev/core";
import type { DocumentHead } from "@qwik.dev/router";
import { LawAndMeaning, Picture, SearchTrigger } from "~/components";
import {
  articleRange,
  ARTICLES,
  CHAPTERS,
  CONTENT,
  eraYears,
  ERAS,
  HOME_PICTURE,
  LEVELS,
} from "~/content";
import { pageHead } from "~/lib";

const ASKED_FIRST = [
  "can-the-police-search-my-home",
  "can-i-join-a-protest",
  "how-old-must-i-be-to-vote",
  "can-i-criticise-the-government",
  "what-can-i-do-if-my-rights-are-broken",
  "does-the-constitution-protect-the-environment",
];

const EDITIONS: Record<(typeof LEVELS)[number]["id"], string> = {
  "5-year-old": "Short sentences to read aloud together.",
  "10-year-old": "The main ideas in everyday words.",
  "15-year-old": "How each part works, with article numbers to look up.",
  citizen: "The full explanation, chapter by chapter.",
};

export default component$(() => {
  const questions = ASKED_FIRST.flatMap(
    (slug) => CONTENT.questions.find((q) => q.slug === slug) ?? [],
  );
  return (
    <>
      <div class="wrap pt-10 sm:pt-16">
        <div class="grid grid-cols-1 items-end gap-x-16 gap-y-7 lg:grid-cols-[7fr_5fr]">
          <h1 class="text-display leading-[1.03] tracking-[-0.035em]">
            The Constitution of Malta, in plain language
          </h1>
          <div>
            <p class="lead">
              Read all {ARTICLES.length} articles word for word, with a clear
              explanation beside each one.
            </p>
            <div class="mt-5">
              <SearchTrigger large />
            </div>
          </div>
        </div>
        <picture>
          <source
            media="(width < 40rem)"
            srcset="/art/home-narrow.svg"
            width={720}
            height={620}
          />
          <img
            src="/art/home.svg"
            alt={HOME_PICTURE}
            width={1640}
            height={620}
            fetchPriority="high"
            class="frame mt-10 sm:mt-14"
          />
        </picture>
      </div>

      <section class="wrap mt-24 sm:mt-32" aria-labelledby="beside">
        <div class="mb-8 grid items-end gap-x-16 gap-y-3 lg:grid-cols-[7fr_5fr]">
          <h2 id="beside" class="text-title leading-[1.1] tracking-[-0.028em]">
            The law on one side, its meaning on the other
          </h2>
          <p>
            The Constitution is written in legal language, but it belongs to
            everyone. You always see the real text next to the explanation, so
            you can check one against the other.
          </p>
        </div>
        <LawAndMeaning />
      </section>

      <section class="wrap mt-24 sm:mt-32" aria-labelledby="chapters">
        <div class="chapter-index grid gap-x-16 lg:grid-cols-2">
          <div>
            <h2
              id="chapters"
              class="text-title leading-[1.1] tracking-[-0.028em]"
            >
              Twelve chapters
            </h2>
            <ol class="mt-8 border-b border-rule">
              {CHAPTERS.map((chapter) => (
                <li key={chapter.id} class="border-t border-rule">
                  <a
                    href={`/chapters/${chapter.id}/`}
                    class="plain-link grid grid-cols-[2.75rem_1fr_auto] items-baseline py-3.5"
                  >
                    <span class="text-soft tabular-nums">{chapter.id}</span>
                    <strong class="plain-title text-[1.1875rem] leading-snug tracking-tight">
                      {chapter.title}
                    </strong>
                    <span class="label max-sm:hidden">
                      {articleRange(chapter.id)}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
          <div class="max-lg:hidden" aria-hidden="true">
            <div class="preview sticky top-24 grid">
              {CHAPTERS.map(({ id, summary }) => (
                <div key={id}>
                  <Picture name={`chapter-${id}`} alt="" />
                  <p class="lead mt-5">{summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section class="mt-24 bg-wash py-20 sm:mt-32 sm:py-24">
        <div class="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[5fr_7fr]">
          <div>
            <h2 class="text-title leading-[1.1] tracking-[-0.028em]">
              Four reading levels
            </h2>
            <p class="mt-4 max-w-md">
              Every chapter is explained four times. Change the level on any
              page, or open a complete edition to read at home or print for
              class.
            </p>
          </div>
          <ul class="border-b border-rule">
            {LEVELS.map(({ id, label, path }) => (
              <li key={id} class="border-t border-rule">
                <a
                  href={path}
                  class="plain-link grid items-baseline gap-x-6 py-4 sm:grid-cols-[7rem_1fr]"
                >
                  <strong class="plain-title text-[1.1875rem] tracking-tight">
                    {label}
                  </strong>
                  <span>{EDITIONS[id]}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section class="wrap mt-24 sm:mt-32" aria-labelledby="history">
        <div class="grid items-center gap-x-16 gap-y-10 lg:grid-cols-2">
          <Picture name={ERAS[3]?.slug ?? ""} alt={ERAS[3]?.picture ?? ""} />
          <div>
            <h2
              id="history"
              class="text-title leading-[1.1] tracking-[-0.028em]"
            >
              From colony to republic
            </h2>
            <ol class="mt-6 border-b border-rule">
              {ERAS.map((era, i) => (
                <li key={era.slug} class="border-t border-rule">
                  <a
                    href={`/history/#${era.slug}`}
                    class="plain-link grid items-baseline gap-x-6 py-3 sm:grid-cols-[7.5rem_1fr]"
                  >
                    <span class="label tabular-nums">{eraYears(i)}</span>
                    <strong class="plain-title">{era.title}</strong>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section class="wrap mt-24 sm:mt-32" aria-labelledby="questions">
        <div class="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <h2
            id="questions"
            class="text-title leading-[1.1] tracking-[-0.028em]"
          >
            Questions people ask
          </h2>
          <a href="/questions/" class="py-1.5">
            See all {CONTENT.questions.length} questions
          </a>
        </div>
        <ul class="mt-8 grid gap-x-16 sm:grid-cols-2">
          {questions.map((q) => (
            <li key={q.slug} class="border-t border-rule">
              <a
                href={`/questions/#${q.slug}`}
                class="plain-link block h-full py-5"
              >
                <strong class="plain-title text-[1.1875rem] tracking-tight">
                  {q.question}
                </strong>
                <span class="mt-1 line-clamp-2">{q.answer}</span>
              </a>
            </li>
          ))}
        </ul>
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
