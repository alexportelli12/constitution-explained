import { component$ } from "@qwik.dev/core";
import type { DocumentHead } from "@qwik.dev/router";
import {
  Banner,
  Breadcrumbs,
  LevelSwitch,
  LevelText,
  Listen,
  Poster,
} from "~/components";
import { CHAPTERS, CONTENT, ERAS, eraYears, voicesOf } from "~/content";
import { pageHead, type Crumb } from "~/lib";

const crumbs: readonly Crumb[] = [
  { name: "Home", path: "/" },
  { name: "History", path: "/history/" },
];

export default component$(() => (
  <div class="levels">
    <div class="wrap pt-6 pb-8 lg:pt-12">
      <Breadcrumbs crumbs={crumbs} />
      <h1 class="mt-3 max-w-[16ch] text-display leading-none tracking-[-0.05em]">
        How Malta got its Constitution
      </h1>
      <p class="lead measure mt-6">
        From islands ruled by others to a republic that writes its own rules, in
        five periods.
      </p>
      <nav aria-label="Periods" class="no-print mt-8">
        <ol class="flex flex-wrap gap-2">
          {ERAS.map((era, i) => (
            <li key={era.slug}>
              <a
                href={`#${era.slug}`}
                class="control"
                aria-label={`${eraYears(i)}: ${era.title}`}
              >
                {eraYears(i)}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </div>
    <div class="level-bar no-print">
      <div class="wrap py-3">
        <LevelSwitch />
      </div>
    </div>

    {CONTENT.eras.map((era, i) => (
      <section
        key={era.slug}
        id={era.slug}
        class={i ? "scroll-mt-[-5rem] pt-20 sm:pt-28" : "pt-5"}
        aria-labelledby={`${era.slug}-title`}
      >
        <Banner name={era.slug} alt={era.picture}>
          <p class="text-lg font-medium text-ink">{eraYears(i)}</p>
          <h2 id={`${era.slug}-title`} class="mt-2 text-title">
            {era.title}
          </h2>
          <p class="lead mt-4">{era.summary}</p>
          <div class="mt-6">
            <Listen
              title={era.title}
              voices={voicesOf(era.slug)}
              picture={era.slug}
            />
          </div>
        </Banner>
        <div class="wrap grid items-start gap-x-20 gap-y-12 pt-10 lg:grid-cols-[1fr_21rem] lg:pt-14">
          <LevelText html={era.html} />
          <div class="lg:sticky lg:top-40 lg:col-start-2 lg:row-start-1">
            <h3 class="text-base">Key dates</h3>
            <ol class="mt-3">
              {CONTENT.timeline
                .filter((entry) => entry.era === i)
                .map((entry) => (
                  <li
                    key={entry.year}
                    class="line grid grid-cols-[3.75rem_1fr] py-3 text-[0.9375rem] leading-normal"
                  >
                    <strong>{entry.year}</strong>
                    <span>{entry.text}</span>
                  </li>
                ))}
            </ol>
          </div>
        </div>
      </section>
    ))}
    <div class="wrap mt-24">
      {CHAPTERS.slice(0, 1).map((chapter) => (
        <Poster
          key={chapter.id}
          chapter={chapter}
          label="What it says today, from chapter 1"
          wide
        />
      ))}
    </div>
  </div>
));

export const head: DocumentHead = () =>
  pageHead({
    path: "/history/",
    title: "History of the Constitution of Malta, in pictures",
    description:
      "How Malta went from the Knights and British rule to independence in 1964 and a republic in 1974, and how its Constitution has changed since. In five pictures.",
    social: "history",
    socialAlt: ERAS[3]?.picture ?? "",
    crumbs,
    markdown: "/history.md",
  });
