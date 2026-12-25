import { component$ } from "@qwik.dev/core";
import {
  useLocation,
  type DocumentHead,
  type StaticGenerateHandler,
} from "@qwik.dev/router";
import {
  Breadcrumbs,
  CheckNotice,
  LawText,
  Listen,
  NextPrevious,
  Picture,
  Sidebar,
} from "~/components";
import {
  ARTICLES,
  CHECKED_ON,
  CONTENT,
  findArticle,
  findChapter,
  neighbours,
  SITE,
} from "~/content";
import {
  CONTENTS_SCRIPT,
  constitutionId,
  pageHead,
  shorten,
  type Crumb,
} from "~/lib";
import type { Article } from "~/models";

const crumbsFor = (article: Article): Crumb[] => [
  { name: "Home", path: "/" },
  {
    name: `Chapter ${article.chapter}: ${findChapter(article.chapter)?.title ?? ""}`,
    short: `Chapter ${article.chapter}`,
    path: `/chapters/${article.chapter}/`,
  },
  { name: `Article ${article.id}`, path: `/articles/${article.id}/` },
];

const step = (label: string, article?: Article) =>
  article && {
    href: `/articles/${article.id}/`,
    label: `${label}: article ${article.id}`,
    title: article.heading,
  };

export default component$(() => {
  const { params } = useLocation();
  const article = findArticle(params.article ?? "");
  if (!article) return <p class="wrap py-20">There is no such article.</p>;

  const near = neighbours(ARTICLES, ARTICLES.indexOf(article));
  const siblings = ARTICLES.filter((a) => a.chapter === article.chapter);
  const questions = CONTENT.questions.filter((q) =>
    q.articles.includes(article.id),
  );
  const words = CONTENT.words
    .filter((w) => article.words.includes(w.slug))
    .slice(0, 7);

  return (
    <div class="wrap shell">
      <Sidebar label={`Chapter ${article.chapter}`}>
        <a
          href={`/chapters/${article.chapter}/`}
          class="plain-link sticky top-0 grid grid-cols-[4.5rem_1fr] items-center gap-3 bg-ground pb-3"
        >
          <Picture
            name={`chapter-${article.chapter}`}
            alt=""
            class="!rounded-md"
          />
          <strong class="plain-title text-[0.9375rem] leading-snug">
            {findChapter(article.chapter)?.title}
          </strong>
        </a>
        <ol class="toc border-t border-rule pt-2">
          {siblings.map(({ id, heading }) => (
            <li key={id}>
              <a
                href={`/articles/${id}/`}
                aria-current={id === article.id ? "page" : undefined}
              >
                <span>{id}</span>
                <span>{heading}</span>
              </a>
            </li>
          ))}
        </ol>
        <script dangerouslySetInnerHTML={CONTENTS_SCRIPT} />
      </Sidebar>

      <div>
        <article>
          <Breadcrumbs crumbs={crumbsFor(article)} />
          <h1 class="mt-3">
            <span class="mb-1.5 block text-[0.5em] font-medium tracking-tight text-soft">
              Article {article.id}
            </span>
            {article.heading}
          </h1>

          <div class="mt-8 grid gap-x-12 gap-y-10 border-t border-rule pt-8 xl:grid-cols-[1fr_20rem]">
            <section
              aria-labelledby="plain-title"
              class="self-start rounded-frame bg-wash p-6 xl:sticky xl:top-24 xl:order-2"
            >
              <h2
                id="plain-title"
                class="label mb-3 text-[0.875rem] tracking-normal text-soft"
              >
                What it means
              </h2>
              <p
                id="plain"
                class="mb-5 text-[1.125rem] leading-relaxed text-ink"
              >
                {article.plain}
              </p>
              <Listen target="plain" />
            </section>

            <div class="space-y-8">
              {article.status !== "same" && <CheckNotice article={article} />}
              <section aria-labelledby="law-title">
                <h2
                  id="law-title"
                  class="label mb-3 text-[0.875rem] tracking-normal text-soft"
                >
                  What the law says
                </h2>
                <LawText article={article} />
              </section>
              <p class="border-t border-rule pt-4 text-[0.9375rem] text-soft">
                {article.status === "same" &&
                  `Compared with the official text on ${CHECKED_ON}: no difference in meaning. `}
                <a href={SITE.official}>
                  Read the official text on legislation.mt
                </a>
              </p>
            </div>
          </div>

          {(words.length > 0 ||
            article.mentionedIn.length > 0 ||
            questions.length > 0) && (
            <div class="mt-14 grid gap-x-12 gap-y-10 border-t border-rule pt-8 text-[0.9375rem] md:grid-cols-2">
              {words.length > 0 && (
                <section aria-labelledby="words-title">
                  <h2 id="words-title" class="text-minor">
                    Words to know
                  </h2>
                  <dl class="mt-3 space-y-3">
                    {words.map((word) => (
                      <div key={word.slug}>
                        <dt>{word.word}</dt>
                        <dd>{word.meaning}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              )}
              <div class="space-y-10">
                {questions.length > 0 && (
                  <section aria-labelledby="asked-title">
                    <h2 id="asked-title" class="text-minor">
                      Questions about it
                    </h2>
                    <ul class="mt-2">
                      {questions.map((q) => (
                        <li key={q.slug}>
                          <a
                            href={`/questions/#${q.slug}`}
                            class="inline-block py-1"
                          >
                            {q.question}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
                {article.mentionedIn.length > 0 && (
                  <section aria-labelledby="mentions-title">
                    <h2 id="mentions-title" class="text-minor">
                      Mentioned in
                    </h2>
                    <ul class="mt-2">
                      {article.mentionedIn.map((id) => (
                        <li key={id}>
                          <a
                            href={`/articles/${id}/`}
                            class="inline-block py-1"
                          >
                            Article {id}: {findArticle(id)?.heading}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
              </div>
            </div>
          )}
        </article>
        <div class="mt-14">
          <NextPrevious
            name="Articles"
            previous={step("Previous", near.previous)}
            next={step("Next", near.next)}
          />
        </div>
      </div>
    </div>
  );
});

export const head: DocumentHead = ({ params }) => {
  const article = findArticle(params.article ?? "");
  if (!article) return {};
  return pageHead({
    path: `/articles/${article.id}/`,
    title: `Article ${article.id}: ${shorten(article.heading, 62)} | Constitution of Malta`,
    description: shorten(
      `Article ${article.id} of the Constitution of Malta: ${article.plain}`,
    ),
    social: `article-${article.id}`,
    socialAlt: `Article ${article.id}: ${article.heading}, beside the picture of chapter ${article.chapter}.`,
    crumbs: crumbsFor(article),
    law: true,
    markdown: `/articles/${article.id}.md`,
    page: {
      about: {
        "@type": "Legislation",
        name: `Constitution of Malta, article ${article.id}: ${article.heading}`,
        legislationIdentifier: `CONST art. ${article.id}`,
        legislationJurisdiction: { "@type": "Country", name: "Malta" },
        isPartOf: { "@id": constitutionId },
        url: SITE.official,
      },
    },
  });
};

export const onStaticGenerate: StaticGenerateHandler = () => ({
  params: ARTICLES.map(({ id }) => ({ article: id })),
});
