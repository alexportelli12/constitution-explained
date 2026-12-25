import { component$ } from "@qwik.dev/core";
import type { DocumentHead } from "@qwik.dev/router";
import { ArticleLinks, Breadcrumbs, Sidebar } from "~/components";
import { CONTENT, HOME_PICTURE } from "~/content";
import { pageHead, type Crumb } from "~/lib";

const crumbs: readonly Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Glossary", path: "/words/" },
];

const letters = [...new Set(CONTENT.words.map(({ word }) => word.charAt(0)))];

export default component$(() => (
  <div class="wrap shell">
    <Sidebar label="Letters">
      <ul class="toc grid grid-cols-4">
        {letters.map((letter) => (
          <li key={letter}>
            <a
              href={`#letter-${letter.toLowerCase()}`}
              class="!m-0 text-center"
            >
              <span>{letter}</span>
            </a>
          </li>
        ))}
      </ul>
    </Sidebar>
    <div>
      <Breadcrumbs crumbs={crumbs} />
      <h1 class="mt-3">Glossary</h1>
      <p class="lead measure mt-4">
        {CONTENT.words.length} words from the Constitution in plain English, and
        where you will meet them.
      </p>
      {letters.map((letter) => (
        <section
          key={letter}
          id={`letter-${letter.toLowerCase()}`}
          class="mt-8 grid border-t border-rule pt-1 sm:grid-cols-[4rem_1fr]"
          aria-label={letter}
        >
          <p class="pt-4 text-2xl font-semibold text-soft" aria-hidden="true">
            {letter}
          </p>
          <dl class="divide-y divide-rule">
            {CONTENT.words
              .filter(({ word }) => word.startsWith(letter))
              .map((word) => (
                <div
                  key={word.slug}
                  id={word.slug}
                  class="grid gap-x-10 gap-y-1 py-4 target:bg-note xl:grid-cols-[2fr_3fr]"
                >
                  <dt class="text-minor">{word.word}</dt>
                  <dd>
                    {word.meaning}
                    <ArticleLinks ids={word.articles} />
                  </dd>
                </div>
              ))}
          </dl>
        </section>
      ))}
    </div>
  </div>
));

export const head: DocumentHead = () =>
  pageHead({
    path: "/words/",
    title: "Legal words in the Constitution of Malta, explained",
    description:
      "What do quorum, assent, proviso and dissolution mean? The legal words in the Constitution of Malta in plain English, with the articles that use them.",
    social: "home",
    socialAlt: HOME_PICTURE,
    crumbs,
    markdown: "/words.md",
    page: {
      mainEntity: {
        "@type": "DefinedTermSet",
        name: "Words in the Constitution of Malta",
        hasDefinedTerm: CONTENT.words.map((w) => ({
          "@type": "DefinedTerm",
          name: w.word,
          description: w.meaning,
          url: `https://constitutionofmalta.com/words/#${w.slug}`,
        })),
      },
    },
  });
