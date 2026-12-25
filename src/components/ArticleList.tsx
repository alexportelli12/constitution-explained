import { component$ } from "@qwik.dev/core";
import type { Article } from "~/models";
import { LawText } from "./LawText";

/** The articles of a chapter: number, heading, and what each one means. */
export const ArticleList = component$<{ articles: readonly Article[] }>(
  ({ articles }) => (
    <ol class="border-b border-rule">
      {articles.map((article, i) => (
        <li
          key={article.id}
          id={`article-${article.id}`}
          class="scroll-mt-20 border-t border-rule"
        >
          {article.part && article.part !== articles[i - 1]?.part && (
            <h3 class="border-b border-rule bg-wash px-3 py-2.5 text-base">
              {article.part}
            </h3>
          )}
          {article.repealed ? (
            <div class="grid grid-cols-[3.25rem_1fr] py-4 text-soft">
              <span class="tabular-nums">{article.id}</span>
              <div class="grid gap-x-10 gap-y-1 xl:grid-cols-[2fr_3fr]">
                <h3 class="text-[1.0625rem] font-medium tracking-normal text-soft">
                  {article.heading}
                </h3>
                <LawText article={article} />
              </div>
            </div>
          ) : (
            <a
              href={`/articles/${article.id}/`}
              class="plain-link grid grid-cols-[3.25rem_1fr] py-4"
            >
              <span class="text-soft tabular-nums">{article.id}</span>
              <span class="grid gap-x-10 gap-y-1 xl:grid-cols-[2fr_3fr]">
                <strong class="plain-title leading-snug">
                  {article.heading}
                </strong>
                <span class="text-[1rem] leading-relaxed">{article.plain}</span>
              </span>
            </a>
          )}
        </li>
      ))}
    </ol>
  ),
);
