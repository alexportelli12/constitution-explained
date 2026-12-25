import { component$ } from "@qwik.dev/core";
import {
  useLocation,
  type DocumentHead,
  type StaticGenerateHandler,
} from "@qwik.dev/router";
import {
  ArticleList,
  Breadcrumbs,
  ChapterText,
  ChapterToc,
  LevelSwitch,
  Listen,
  NextPrevious,
  Picture,
  Sidebar,
} from "~/components";
import { articlesOf, CHAPTERS, findChapter, neighbours } from "~/content";
import { constitutionId, pageHead, type Crumb } from "~/lib";
import type { Chapter } from "~/models";

const crumbsFor = (chapter: Chapter): Crumb[] => [
  { name: "Home", path: "/" },
  { name: "Chapters", path: "/chapters/" },
  { name: `Chapter ${chapter.id}`, path: `/chapters/${chapter.id}/` },
];

const step = (label: string, chapter?: Chapter) =>
  chapter && {
    href: `/chapters/${chapter.id}/`,
    label: `${label}: chapter ${chapter.id}`,
    title: chapter.title,
  };

export default component$(() => {
  const { params } = useLocation();
  const chapter = findChapter(params.chapter ?? "");
  if (!chapter) return <p class="wrap py-20">There is no such chapter.</p>;

  const articles = articlesOf(chapter.id);
  const inForce = articles.filter((a) => !a.repealed);
  const differing = inForce.filter((a) => a.status !== "same");
  const near = neighbours(CHAPTERS, CHAPTERS.indexOf(chapter));

  return (
    <div class="wrap shell">
      <Sidebar label="Chapters">
        <ChapterToc current={chapter.id} />
      </Sidebar>
      <div>
        <Breadcrumbs crumbs={crumbsFor(chapter)} />
        <div class="mt-3 grid gap-x-10 gap-y-7 sm:grid-cols-[1fr_16rem] sm:items-center xl:grid-cols-[1fr_24rem]">
          <div>
            <h1>{chapter.title}</h1>
            <p class="lead mt-4">{chapter.summary}</p>
            <p class="mt-5">
              <a href="#articles" class="control">
                {inForce.length === 1
                  ? "Read its one article"
                  : `Read its ${inForce.length} articles`}
              </a>
            </p>
          </div>
          <Picture name={`chapter-${chapter.id}`} alt={chapter.picture} first />
        </div>

        <section class="levels mt-12" aria-labelledby="explained">
          <h2 id="explained" class="sr-only">
            The chapter explained
          </h2>
          <div class="flex flex-wrap items-end justify-between gap-4 border-y border-rule py-4">
            <LevelSwitch />
            <Listen target="explanation" />
          </div>
          <div id="explanation" class="mt-8">
            <ChapterText chapter={chapter.id} />
          </div>
        </section>

        <section id="articles" class="mt-20" aria-labelledby="articles-title">
          <h2 id="articles-title">
            {inForce.length === 1 ? "The article" : "The articles"}
          </h2>
          <p class="measure mt-2 mb-6">
            Open an article to read it word for word.
            {differing.length > 0 && (
              <>
                {" "}
                Our copy of {differing.length} of these does not match the
                official text, and their pages say how.
              </>
            )}
          </p>
          <ArticleList articles={articles} />
        </section>

        <div class="mt-14">
          <NextPrevious
            name="Chapters"
            previous={step("Previous", near.previous)}
            next={step("Next", near.next)}
          />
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
