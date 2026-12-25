import { component$ } from "@qwik.dev/core";
import {
  useLocation,
  type DocumentHead,
  type StaticGenerateHandler,
} from "@qwik.dev/router";
import {
  Breadcrumbs,
  Crop,
  LawText,
  Listen,
  NextPrevious,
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
  voicesOf,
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
          <Crop
            chapter={article.chapter}
            class="aspect-[3/2] !rounded-lg"
            quiet
          />
          <strong class="plain-title text-[0.9375rem] leading-snug">
            {findChapter(article.chapter)?.title}
          </strong>
        </a>
        <ol class="toc toc-articles border-t border-rule pt-2">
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
          <h1 class="mt-4">
            <span class="mb-3 block text-[0.42em] leading-none font-medium tracking-tight text-link">
              Article {article.id}
            </span>
            {article.heading}
          </h1>

          <section
            aria-labelledby="plain-title"
            class="mt-8 rounded-[1.5rem] bg-sky p-7 sm:p-10"
          >
            <h2
              id="plain-title"
              class="label mb-3 text-[0.875rem] tracking-normal text-soft"
            >
              What it means
            </h2>
            <p
              id="plain"
              class="measure mb-6 text-[clamp(1.25rem,1.1rem+0.6vw,1.5625rem)] leading-[1.45] font-medium tracking-[-0.018em] text-pretty text-ink"
            >
              {article.plain}
            </p>
            <Listen
              title={`Article ${article.id}: ${article.heading}`}
              voices={voicesOf(`article-${article.id}`)}
              picture={`chapter-${article.chapter}`}
            />
          </section>

          <div class="mt-12 grid gap-x-16 gap-y-12 xl:grid-cols-[minmax(0,1fr)_17rem]">
            <section aria-labelledby="law-title" class="space-y-7">
              <h2 id="law-title" class="text-minor">
                The exact words of the law
              </h2>
              <LawText article={article} />
              <p class="border-t border-rule pt-4 text-[0.9375rem] text-soft">
                Copied from the official text on {CHECKED_ON}.{" "}
                <a href={SITE.official}>
                  Read the official text on legislation.mt
                </a>
              </p>
            </section>

            {(words.length > 0 ||
              article.mentionedIn.length > 0 ||
              questions.length > 0) && (
              <div class="space-y-10 text-[0.9375rem]">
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
            )}
          </div>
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
