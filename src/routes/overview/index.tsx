import { component$ } from "@qwik.dev/core";
import type { DocumentHead } from "@qwik.dev/router";
import {
  Breadcrumbs,
  ChapterToc,
  LevelSwitch,
  LevelText,
  Listen,
  Note,
  Picture,
  Sidebar,
} from "~/components";
import { CONTENT } from "~/content";
import { pageHead, type Crumb } from "~/lib";

const crumbs: readonly Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Overview", path: "/overview/" },
];

const PICTURE =
  "A large open book with a red ribbon on a limestone wall, with prickly pears on both sides and the sun behind it.";

export default component$(() => (
  <div class="wrap shell">
    <Sidebar label="Chapters">
      <ChapterToc />
    </Sidebar>
    <div>
      <Breadcrumbs crumbs={crumbs} />
      <div class="mt-3 grid gap-x-10 gap-y-7 sm:grid-cols-[1fr_16rem] sm:items-center xl:grid-cols-[1fr_24rem]">
        <div>
          <h1>What is the Constitution?</h1>
          <p class="lead mt-4">
            It is Malta's highest law. It says who holds power, what they may do
            with it, and which rights nobody can take from you.
          </p>
        </div>
        <Picture name="overview" alt={PICTURE} first />
      </div>

      <section class="levels mt-12" aria-labelledby="explained">
        <h2 id="explained" class="sr-only">
          The Constitution explained
        </h2>
        <div class="flex flex-wrap items-end justify-between gap-4 border-y border-rule py-4">
          <LevelSwitch />
          <Listen target="explanation" />
        </div>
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
