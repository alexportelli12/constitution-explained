import { component$ } from "@qwik.dev/core";
import type { DocumentHead } from "@qwik.dev/router";
import { Breadcrumbs, Picture } from "~/components";
import { articleRange, CHAPTER_GROUPS, CHAPTERS } from "~/content";
import { constitutionId, pageHead, type Crumb } from "~/lib";

const crumbs: readonly Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Chapters", path: "/chapters/" },
];

export default component$(() => (
  <div class="wrap pt-5 lg:pt-10">
    <Breadcrumbs crumbs={crumbs} />
    <h1 class="mt-3">Chapters</h1>
    <p class="lead measure mt-4">
      The Constitution has eleven numbered chapters, and chapter 10A, which was
      added later. Open one to read its articles and what they mean.
    </p>
    {CHAPTER_GROUPS.map(({ title, chapters }, group) => (
      <section
        key={title}
        class="mt-12 grid gap-x-12 gap-y-6 border-t border-rule pt-6 lg:mt-16 lg:grid-cols-[13rem_1fr]"
      >
        <h2 class="text-[1.375rem]">{title}</h2>
        <ul class="grid gap-x-8 gap-y-10 sm:grid-cols-2">
          {CHAPTERS.filter(({ id }) => chapters.includes(id)).map(
            (chapter, i, list) => (
              <li
                key={chapter.id}
                class={list.length % 2 && i === 0 ? "sm:col-span-2" : ""}
              >
                <a
                  href={`/chapters/${chapter.id}/`}
                  class={[
                    "plain-link grid gap-x-8 gap-y-4",
                    list.length % 2 && i === 0
                      ? "items-center sm:grid-cols-2"
                      : "",
                  ]}
                >
                  <Picture
                    name={`chapter-${chapter.id}`}
                    alt={chapter.picture}
                    first={group === 0 && i === 0}
                  />
                  <span>
                    <span class="label block">
                      Chapter {chapter.id} · {articleRange(chapter.id)}
                    </span>
                    <strong class="plain-title mt-1 block text-[1.3125rem] leading-snug tracking-tight">
                      {chapter.title}
                    </strong>
                    <span class="mt-1.5 block">{chapter.summary}</span>
                  </span>
                </a>
              </li>
            ),
          )}
        </ul>
      </section>
    ))}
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
