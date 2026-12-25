import { component$ } from "@qwik.dev/core";
import type { DocumentHead } from "@qwik.dev/router";
import {
  Breadcrumbs,
  LevelSwitch,
  LevelText,
  Note,
  Picture,
  Sidebar,
} from "~/components";
import { CONTENT, ERAS, eraYears } from "~/content";
import { pageHead, type Crumb } from "~/lib";

const crumbs: readonly Crumb[] = [
  { name: "Home", path: "/" },
  { name: "History", path: "/history/" },
];

export default component$(() => (
  <div class="wrap shell levels">
    <Sidebar label="Periods">
      <ol class="toc">
        {ERAS.map((era, i) => (
          <li key={era.slug}>
            <a href={`#${era.slug}`} class="!block">
              <span class="label block tabular-nums">{eraYears(i)}</span>
              <span>{era.title}</span>
            </a>
          </li>
        ))}
      </ol>
    </Sidebar>
    <div>
      <Breadcrumbs crumbs={crumbs} />
      <h1 class="mt-3">How Malta got its Constitution</h1>
      <p class="lead measure mt-4">
        From islands ruled by others to a republic that writes its own rules, in
        five periods.
      </p>
      <div class="mt-8 border-y border-rule py-4">
        <LevelSwitch />
      </div>

      {CONTENT.eras.map((era, i) => (
        <section
          key={era.slug}
          id={era.slug}
          class={i ? "mt-20 border-t border-rule pt-10" : "mt-10"}
          aria-labelledby={`${era.slug}-title`}
        >
          <div class="grid items-start gap-x-12 gap-y-8 xl:grid-cols-[1fr_19rem]">
            <div>
              <Picture name={era.slug} alt={era.picture} first={i === 0} />
              <p class="label mt-8 tabular-nums">{eraYears(i)}</p>
              <h2 id={`${era.slug}-title`} class="mt-1 mb-5">
                {era.title}
              </h2>
              <LevelText html={era.html} />
            </div>
            <div class="xl:sticky xl:top-24">
              <h3 class="text-base">Key dates</h3>
              <ol class="mt-3">
                {CONTENT.timeline
                  .filter((entry) => entry.era === i)
                  .map((entry) => (
                    <li
                      key={entry.year}
                      class="grid grid-cols-[3.25rem_1fr] border-t border-rule py-2.5 text-[0.9375rem] leading-normal"
                    >
                      <strong class="tabular-nums">{entry.year}</strong>
                      <span>{entry.text}</span>
                    </li>
                  ))}
              </ol>
              {i === 3 && (
                <div class="mt-5">
                  <Note>
                    Some of these texts say that neutrality was written into the
                    Constitution in 1974. The official text dates that rule, in{" "}
                    <a href="/articles/1/">article 1</a>, to a change made in
                    1987.
                  </Note>
                </div>
              )}
            </div>
          </div>
        </section>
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
