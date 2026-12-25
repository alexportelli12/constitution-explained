import { component$ } from "@qwik.dev/core";
import type { DocumentHead } from "@qwik.dev/router";
import { Breadcrumbs, Crop, LevelSwitch, Lines } from "~/components";
import { CHAPTER_GROUPS, chapterLines, CHAPTERS } from "~/content";
import { constitutionId, pageHead, type Crumb } from "~/lib";

const crumbs: readonly Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Chapters", path: "/chapters/" },
];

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
        <ul class="mt-6 grid gap-x-6 gap-y-12 sm:mt-8 sm:grid-cols-2">
          {CHAPTERS.filter(({ id }) => chapters.includes(id)).map(
            (chapter, i, list) => {
              const wide = list.length % 2 === 1 && i === 0;
              return (
                <li key={chapter.id} class={wide ? "sm:col-span-2" : "rise"}>
                  <a
                    href={`/chapters/${chapter.id}/`}
                    class={[
                      "plain-link grid gap-x-12 gap-y-5",
                      wide && "items-center sm:grid-cols-[7fr_5fr]",
                    ]}
                  >
                    <Crop
                      chapter={chapter.id}
                      class="aspect-[3/2]"
                      first={group === 0 && i === 0}
                    />
                    <span>
                      <span class="label block">Chapter {chapter.id}</span>
                      <strong
                        class={[
                          "plain-title mt-1.5 block leading-[1.12] font-[560] tracking-[-0.03em] [font-stretch:110%]",
                          wide ? "text-title" : "text-[1.625rem]",
                        ]}
                      >
                        {chapter.title}
                      </strong>
                      <span
                        class={[
                          "mt-2.5 block max-w-md",
                          wide && "lead sm:mt-5",
                        ]}
                      >
                        <Lines lines={chapterLines(chapter)} />
                      </span>
                    </span>
                  </a>
                </li>
              );
            },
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
