import { component$ } from "@qwik.dev/core";
import type { DocumentHead } from "@qwik.dev/router";
import { ArticleLinks, Breadcrumbs, Sidebar } from "~/components";
import { CONTENT, HOME_PICTURE } from "~/content";
import { pageHead, slugify, type Crumb } from "~/lib";

const crumbs: readonly Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Questions", path: "/questions/" },
];

const topics = [...new Set(CONTENT.questions.map((q) => q.topic))];

export default component$(() => (
  <div class="wrap shell">
    <Sidebar label="Topics">
      <ul class="toc">
        {topics.map((topic) => (
          <li key={topic}>
            <a href={`#${slugify(topic)}`}>
              <span>{topic}</span>
            </a>
          </li>
        ))}
      </ul>
    </Sidebar>
    <div>
      <Breadcrumbs crumbs={crumbs} />
      <h1 class="mt-3">Questions people ask</h1>
      <p class="lead measure mt-4">
        Everyday questions, answered from the articles. These are explanations
        and not legal advice: for your own case, speak to a lawyer.
      </p>
      {topics.map((topic) => (
        <section
          key={topic}
          id={slugify(topic)}
          class="mt-14"
          aria-labelledby={`${slugify(topic)}-title`}
        >
          <h2 id={`${slugify(topic)}-title`}>{topic}</h2>
          <div class="mt-5 border-b border-rule">
            {CONTENT.questions
              .filter((q) => q.topic === topic)
              .map((q) => (
                <article
                  key={q.slug}
                  id={q.slug}
                  class="grid gap-x-10 gap-y-2 border-t border-rule py-6 target:bg-note xl:grid-cols-[2fr_3fr]"
                >
                  <h3 class="leading-snug">{q.question}</h3>
                  <div>
                    <p>{q.answer}</p>
                    <ArticleLinks ids={q.articles} />
                  </div>
                </article>
              ))}
          </div>
        </section>
      ))}
    </div>
  </div>
));

export const head: DocumentHead = () =>
  pageHead({
    path: "/questions/",
    title: "Your rights in Malta: everyday questions answered",
    description:
      "Can the police search my home? Can I join a protest? How old must I be to vote? Plain answers from the Constitution of Malta, with the article behind each one.",
    social: "questions",
    socialAlt: HOME_PICTURE,
    crumbs,
    markdown: "/questions.md",
    page: {
      "@type": "FAQPage",
      mainEntity: CONTENT.questions.map((q) => ({
        "@type": "Question",
        name: q.question,
        acceptedAnswer: { "@type": "Answer", text: q.answer },
      })),
    },
  });
