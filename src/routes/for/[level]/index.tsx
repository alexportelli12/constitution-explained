import { $, component$ } from "@qwik.dev/core";
import {
  useLocation,
  type DocumentHead,
  type StaticGenerateHandler,
} from "@qwik.dev/router";
import {
  Breadcrumbs,
  ChapterText,
  ChapterToc,
  Listen,
  Picture,
  PrinterIcon,
  Sidebar,
} from "~/components";
import { CHAPTERS, HOME_PICTURE, LEVELS, voicesOf } from "~/content";
import { pageHead, type Crumb } from "~/lib";
import type { Level } from "~/models";

const findLevel = (segment?: string) =>
  LEVELS.find((l) => l.path === `/for/${segment}/`);

const crumbsFor = (level: Level): Crumb[] => [
  { name: "Home", path: "/" },
  { name: `For ${level.audience}`, path: level.path },
];

const AGES: Record<Level["id"], string> = {
  "5-year-old": "5-9",
  "10-year-old": "10-14",
  "15-year-old": "15-17",
  citizen: "18-",
};

export default component$(() => {
  const { params } = useLocation();
  const level = findLevel(params.level);
  const print = $(() => window.print());
  if (!level) return <p class="wrap py-20">There is no such page.</p>;
  return (
    <div class="wrap shell">
      <Sidebar label="Chapters">
        <ChapterToc anchors />
      </Sidebar>
      <div>
        <Breadcrumbs crumbs={crumbsFor(level)} />
        <h1 class="mt-3">The Constitution of Malta for {level.audience}</h1>
        <p class="lead measure mt-4">
          All twelve chapters on one page, to read together, print or use in
          class.
        </p>
        <div class="no-print mt-6 flex flex-wrap items-center gap-2">
          <button type="button" class="control" onClick$={print}>
            <PrinterIcon width={18} height={18} /> Print
          </button>
          {LEVELS.filter(({ id }) => id !== level.id).map(
            ({ id, path, audience }) => (
              <a key={id} href={path} class="control">
                For {audience}
              </a>
            ),
          )}
        </div>
        {CHAPTERS.map((chapter, i) => (
          <section
            key={chapter.id}
            id={`chapter-${chapter.id}`}
            class="page-break mt-16 border-t border-rule pt-10"
            aria-labelledby={`chapter-${chapter.id}-title`}
          >
            <div class="grid gap-x-12 gap-y-6 xl:grid-cols-[1fr_17rem]">
              <div>
                <p class="label">Chapter {chapter.id}</p>
                <h2 id={`chapter-${chapter.id}-title`} class="mt-1 mb-6">
                  {chapter.title}
                </h2>
                <div class="no-print mb-9">
                  <Listen
                    title={chapter.title}
                    voices={voicesOf(`chapter-${chapter.id}-${level.id}`)}
                    picture={`chapter-${chapter.id}`}
                  />
                </div>
                <ChapterText chapter={chapter.id} only={level.id} />
                <p class="no-print mt-5">
                  <a href={`/chapters/${chapter.id}/#articles`}>
                    Read the articles of chapter {chapter.id}
                  </a>
                </p>
              </div>
              <div class="max-xl:order-first max-xl:max-w-md">
                <Picture
                  name={`chapter-${chapter.id}`}
                  alt={chapter.picture}
                  first={i === 0}
                />
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
});

export const head: DocumentHead = ({ params }) => {
  const level = findLevel(params.level);
  if (!level) return {};
  return pageHead({
    path: level.path,
    title: `The Constitution of Malta explained for ${level.audience}`,
    description: `All twelve chapters of the Constitution of Malta in words written for ${level.audience}, on one page that you can read together or print.`,
    social: "home",
    socialAlt: HOME_PICTURE,
    crumbs: crumbsFor(level),
    page: {
      "@type": ["WebPage", "LearningResource"],
      learningResourceType: "Explanation",
      typicalAgeRange: AGES[level.id],
    },
  });
};

export const onStaticGenerate: StaticGenerateHandler = () => ({
  params: LEVELS.map(({ path }) => ({ level: path.split("/")[2] ?? "" })),
});
