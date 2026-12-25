import { component$ } from "@qwik.dev/core";
import type { DocumentHead } from "@qwik.dev/router";
import { Breadcrumbs, ChapterToc, FindBox, Sidebar } from "~/components";
import { ARTICLES, CHAPTERS, HOME_PICTURE } from "~/content";
import { pageHead, type Crumb } from "~/lib";

const crumbs: readonly Crumb[] = [
  { name: "Home", path: "/" },
  { name: "All articles", path: "/find/" },
];

export default component$(() => (
  <div class="wrap shell">
    <Sidebar label="Chapters">
      <ChapterToc anchors />
    </Sidebar>
    <div>
      <Breadcrumbs crumbs={crumbs} />
      <h1 class="mt-3 mb-6">All articles</h1>
      <FindBox id="find" />
      {CHAPTERS.map((chapter) => (
        <section
          key={chapter.id}
          id={`chapter-${chapter.id}`}
          class="mt-12 border-t border-rule pt-6"
        >
          <h2 class="text-[1.375rem]">
            {chapter.id}. {chapter.title}
          </h2>
          <ul class="toc toc-articles mt-3 gap-x-10 md:columns-2">
            {ARTICLES.filter((a) => a.chapter === chapter.id).map((article) => (
              <li key={article.id} class="break-inside-avoid">
                <a href={`/articles/${article.id}/`}>
                  <span>{article.id}</span>
                  <span>{article.heading}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  </div>
));

export const head: DocumentHead = () =>
  pageHead({
    path: "/find/",
    title: "Find an article of the Constitution of Malta",
    description:
      "Search the Constitution of Malta by word, question or article number, or go through the full list of its articles, chapter by chapter.",
    social: "home",
    socialAlt: HOME_PICTURE,
    crumbs,
  });
