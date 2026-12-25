import { component$ } from "@qwik.dev/core";
import type { DocumentHead } from "@qwik.dev/router";
import {
  Banner,
  Breadcrumbs,
  ChapterToc,
  LevelBar,
  LevelText,
  Lines,
  Listen,
  Note,
  ReadingTime,
  Sidebar,
} from "~/components";
import { CONTENT, OVERVIEW_LEAD } from "~/content";
import { pageHead, type Crumb } from "~/lib";

const crumbs: readonly Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Overview", path: "/overview/" },
];

const PICTURE =
  "A large open book with a red ribbon on a limestone wall, with prickly pears on both sides and the sun behind it.";

export default component$(() => (
  <div class="levels">
    <Banner name="overview" alt={PICTURE} top>
      <Breadcrumbs crumbs={crumbs} />
      <h1 class="mt-3">What is the Constitution?</h1>
      <p class="lead mt-5">
        <Lines lines={OVERVIEW_LEAD} />
      </p>
    </Banner>
    <div class="wrap shell">
      <Sidebar label="Chapters">
        <ChapterToc />
      </Sidebar>
      <div>
        <section aria-labelledby="explained">
          <h2 id="explained" class="sr-only">
            The Constitution explained
          </h2>
          <LevelBar>
            <ReadingTime html={CONTENT.overview} />
            <Listen target="explanation" compact />
          </LevelBar>
          <div id="explanation" class="mt-8">
            <LevelText html={CONTENT.overview} />
            <div data-level="citizen" class="mt-8">
              <Note>
                <strong>Two details above are not right.</strong> The first
                schedule is a list of old codes of law, and the oaths are in the
                second and third. The official text was also changed again in
                2026.
              </Note>
            </div>
          </div>
        </section>

        <p class="mt-12">
          <a href="/chapters/1/" class="control control-main">
            Start with chapter 1
          </a>
        </p>
      </div>
    </div>
  </div>
));

export const head: DocumentHead = () =>
  pageHead({
    path: "/overview/",
    title: "What is the Constitution of Malta? A short overview",
    description:
      "What the Constitution of Malta is, what it covers and why it matters, in a few minutes. Written for ages 5, 10 and 15, and for adults.",
    social: "overview",
    socialAlt: PICTURE,
    crumbs,
    markdown: "/overview.md",
    page: {
      "@type": ["WebPage", "LearningResource"],
      learningResourceType: "Overview",
      typicalAgeRange: "5-",
    },
  });
