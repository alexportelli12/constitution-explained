import { component$ } from "@qwik.dev/core";
import type { DocumentHead } from "@qwik.dev/router";
import { Breadcrumbs, LevelSwitch, Poster } from "~/components";
import { CHAPTER_GROUPS, CHAPTERS } from "~/content";
import { constitutionId, pageHead, type Crumb } from "~/lib";

const crumbs: readonly Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Chapters", path: "/chapters/" },
];

/** A group fills its rows, whatever its size. One alone lies down. */
const COLUMNS: Readonly<Record<number, string>> = {
  3: "md:grid-cols-3",
  4: "sm:grid-cols-2 xl:grid-cols-4",
};

export default component$(() => (
  <div class="levels wrap pt-6 lg:pt-12">
    <Breadcrumbs crumbs={crumbs} />
    <h1 class="mt-3 text-display leading-none tracking-[-0.05em]">Chapters</h1>
    <p class="lead measure mt-6">
      The Constitution has eleven numbered chapters, and chapter 10A, which was
      added later. Open one to see what it means for you.
    </p>
    <div class="mt-8">
      <LevelSwitch label="Who is reading?" />
    </div>
    {CHAPTER_GROUPS.map(({ title, chapters }, group) => (
      <section key={title} class="mt-14 sm:mt-24">
        <h2>{title}</h2>
        <ul class={["mt-6 grid gap-5 sm:mt-8", COLUMNS[chapters.length]]}>
          {CHAPTERS.filter(({ id }) => chapters.includes(id)).map(
            (chapter, i) => (
              <li key={chapter.id} class="rise">
                <Poster
                  chapter={chapter}
                  wide={chapters.length === 1}
                  first={group === 0 && i === 0}
                />
              </li>
            ),
          )}
        </ul>
      </section>
    ))}
    <p class="mt-20 border-t border-rule pt-5 text-[0.9375rem]">
      Looking for the exact words of the law? They are in the{" "}
      <a href="/find/">list of all articles</a>. The oaths and lists at the end
      of the Constitution are in its <a href="/schedules/">four schedules</a>.
    </p>
  </div>
));

export const head: DocumentHead = () =>
  pageHead({
    path: "/chapters/",
    title: "All 12 chapters of the Constitution of Malta",
    description:
      "The Constitution of Malta chapter by chapter: rights, Parliament, the President, the courts, public money and more, each explained at four reading levels.",
    social: "chapters",
    socialAlt: CHAPTERS.at(-1)?.picture ?? "",
    crumbs,
    page: {
      "@type": "CollectionPage",
      mainEntity: {
        "@type": "ItemList",
        itemListElement: CHAPTERS.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: `Chapter ${c.id}: ${c.title}`,
          url: `https://constitutionofmalta.com/chapters/${c.id}/`,
        })),
      },
      about: { "@id": constitutionId },
    },
  });
