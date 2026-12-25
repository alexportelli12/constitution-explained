import { component$ } from "@qwik.dev/core";
import type { Article } from "~/models";

export const LawText = component$<{ article: Article }>(({ article }) => (
  <div
    class={[
      "law",
      { "law-plain": article.lines.every((line) => !line.marker) },
    ]}
    dangerouslySetInnerHTML={article.html}
  />
));
