import { component$ } from "@qwik.dev/core";
import { CHECKED_ON, SITE } from "~/content";
import type { Article } from "~/models";

/** Warns when our copy of an article is not what the official text says. */
export const CheckNotice = component$<{ article: Article }>(({ article }) => (
  <aside
    aria-labelledby="check-title"
    class="rounded-control border border-note-rule bg-note px-5 py-4 text-[0.9375rem] leading-relaxed"
  >
    <h2 id="check-title" class="text-[1.0625rem] tracking-normal">
      {article.status === "outdated"
        ? "This copy is out of date"
        : "This copy is not the official wording"}
    </h2>
    <p class="mt-1">{article.note}</p>
    <p class="mt-2">
      Compared with the <a href={SITE.official}>official text</a> on{" "}
      {CHECKED_ON}. Use the official text for anything that matters.
    </p>
  </aside>
));
