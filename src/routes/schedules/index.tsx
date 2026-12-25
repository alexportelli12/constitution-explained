import { component$ } from "@qwik.dev/core";
import type { DocumentHead } from "@qwik.dev/router";
import { Breadcrumbs } from "~/components";
import { CHAPTERS, CHECKED_ON, CONTENT, SITE } from "~/content";
import { pageHead, type Crumb } from "~/lib";

const crumbs: readonly Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Chapters", path: "/chapters/" },
  { name: "Schedules", path: "/schedules/" },
];

export default component$(() => (
  <div class="wrap pt-6 lg:pt-12">
    <Breadcrumbs crumbs={crumbs} />
    <h1 class="mt-3">Oaths and lists</h1>
    <p class="lead measure mt-5">
      After its last article the Constitution has four schedules: short lists
      and texts that some of the articles refer to.
    </p>
    {CONTENT.schedules.map(({ slug, title, about, plain, html, lines }) => (
      <section
        key={slug}
        id={slug}
        aria-labelledby={`${slug}-title`}
        class="line mt-14 grid gap-x-16 gap-y-6 pt-8 lg:grid-cols-[2fr_3fr]"
      >
        <div>
          <h2 id={`${slug}-title`}>{title}</h2>
          <p class="mt-6 max-w-md">{plain}</p>
          <p class="label mt-3">{about}</p>
        </div>
        <div
          class={[
            "law",
            { "law-plain": lines.every((line) => !line.marker) },
            { "sm:columns-2": lines.length > 20 },
          ]}
          dangerouslySetInnerHTML={html}
        />
      </section>
    ))}
    <p class="mt-14 border-t border-rule pt-5 text-[0.9375rem] text-soft">
      Copied from the official text on {CHECKED_ON}.{" "}
      <a href={SITE.official}>Read the official text on legislation.mt</a>
    </p>
  </div>
));

export const head: DocumentHead = () =>
  pageHead({
    path: "/schedules/",
    title: "Oaths and schedules of the Constitution of Malta",
    description:
      "The four schedules at the end of the Constitution of Malta: the oaths of the President and the ministers, the oath of allegiance and two lists.",
    social: "chapters",
    socialAlt: CHAPTERS.at(-1)?.picture ?? "",
    crumbs,
    law: true,
    markdown: "/schedules.md",
  });
