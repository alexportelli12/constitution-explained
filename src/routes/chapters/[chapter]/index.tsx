import { component$ } from "@qwik.dev/core";
import {
  useLocation,
  type DocumentHead,
  type StaticGenerateHandler,
} from "@qwik.dev/router";
import {
  ArticleList,
  Ask,
  Banner,
  Breadcrumbs,
  ChapterText,
  ChapterToc,
  LevelBar,
  Lines,
  Listen,
  Poster,
  PlusIcon,
  ReadingTime,
  Sidebar,
} from "~/components";
import {
  articlesOf,
  chapterLines,
  CHAPTERS,
  CONTENT,
  findChapter,
  neighbours,
  voicesOf,
} from "~/content";
import { constitutionId, pageHead, type Crumb } from "~/lib";
import type { Chapter } from "~/models";

const crumbsFor = (chapter: Chapter): Crumb[] => [
  { name: "Home", path: "/" },
  { name: "Chapters", path: "/chapters/" },
  { name: `Chapter ${chapter.id}`, path: `/chapters/${chapter.id}/` },
];

export default component$(() => {
  const { params } = useLocation();
  const chapter = findChapter(params.chapter ?? "");
  if (!chapter) return <p class="wrap py-20">There is no such chapter.</p>;

  const articles = articlesOf(chapter.id);
  const inForce = articles.filter((a) => !a.repealed);
  const near = neighbours(CHAPTERS, CHAPTERS.indexOf(chapter));

  const questions = CONTENT.questions
    .filter((q) => articles.some(({ id }) => id === q.articles[0]))
    .slice(0, 5);

  return (
    <div class="levels">
      <Banner
        name={`chapter-${chapter.id}`}
        alt={chapter.picture}
        top
        travels={chapter.id}
      >
        <Breadcrumbs crumbs={crumbsFor(chapter)} />
        <h1 class="mt-3">{chapter.title}</h1>
        <p class="lead mt-5">
          <Lines lines={chapterLines(chapter)} />
        </p>
      </Banner>
      <div class="wrap shell">
        <Sidebar label="Chapters">
          <ChapterToc current={chapter.id} />
        </Sidebar>
        <div>
          <section aria-labelledby="explained">
            <h2 id="explained" class="sr-only">
              The chapter explained
            </h2>
            <LevelBar>
              <ReadingTime html={CONTENT.explain[chapter.id]} />
              <Listen
                title={chapter.title}
                voices={voicesOf(`chapter-${chapter.id}`)}
                picture={`chapter-${chapter.id}`}
                compact
              />
            </LevelBar>
            <div id="explanation" class="mt-8">
              <ChapterText chapter={chapter.id} />
            </div>
          </section>

          {questions.length > 0 && (
            <section class="mt-20" aria-labelledby="asked">
              <h2 id="asked" class="mb-6">
                Questions about this
              </h2>
              <Ask questions={questions} />
            </section>
          )}

          <div class="mt-20">
            {near.next && (
              <Poster
                chapter={near.next}
                label="Next chapter"
                rel="next"
                wide
              />
            )}
            <div class="mt-5 flex flex-wrap justify-between gap-x-8 px-4 text-[0.9375rem]">
              {near.previous && (
                <a
                  href={`/chapters/${near.previous.id}/`}
                  rel="prev"
                  class="py-1.5"
                >
                  Back to chapter {near.previous.id}: {near.previous.title}
                </a>
              )}
              <a href="/chapters/" class="py-1.5">
                All chapters
              </a>
            </div>
          </div>

          <details class="law-list mt-16">
            <summary>
              <span>
                <strong class="block">The exact words of the law</strong>
                <span class="label">
                  {inForce.length === 1
                    ? "One article"
                    : `${inForce.length} articles`}
                  , if you want to check or quote them
                </span>
              </span>
              <PlusIcon />
            </summary>
            <div id="articles" class="scroll-mt-60 pt-2 pb-4">
              <ArticleList articles={articles} />
            </div>
          </details>
        </div>
      </div>
    </div>
  );
});

export const head: DocumentHead = ({ params }) => {
  const chapter = findChapter(params.chapter ?? "");
  if (!chapter) return {};
  return pageHead({
    path: `/chapters/${chapter.id}/`,
    title: `Chapter ${chapter.id}: ${chapter.title} | Constitution of Malta`,
    description: `${chapter.summary} Chapter ${chapter.id} of the Constitution of Malta, explained for ages 5, 10, 15 and adults.`,
    social: `chapter-${chapter.id}`,
    socialAlt: chapter.picture,
    crumbs: crumbsFor(chapter),
    markdown: `/chapters/${chapter.id}.md`,
    banner: true,
    page: {
      "@type": ["WebPage", "LearningResource"],
      learningResourceType: "Explanation",
      typicalAgeRange: "5-",
      about: {
        "@type": "Legislation",
        name: `Constitution of Malta, Chapter ${chapter.numeral}`,
        legislationJurisdiction: { "@type": "Country", name: "Malta" },
        isPartOf: { "@id": constitutionId },
      },
    },
  });
};

export const onStaticGenerate: StaticGenerateHandler = () => ({
  params: CHAPTERS.map(({ id }) => ({ chapter: id })),
});
