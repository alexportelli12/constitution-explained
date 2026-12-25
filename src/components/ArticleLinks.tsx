import { component$ } from "@qwik.dev/core";
import { findArticle } from "~/content";

/** The articles behind an answer or a definition. */
export const ArticleLinks = component$<{ ids: readonly string[] }>(
  ({ ids }) => (
    <ul class="mt-1 flex flex-wrap gap-x-4 text-[0.9375rem]">
      {ids.map((id) => (
        <li key={id}>
          <a
            href={`/articles/${id}/`}
            class="inline-block py-1"
            aria-label={`Article ${id}: ${findArticle(id)?.heading ?? ""}`}
          >
            Article {id}
          </a>
        </li>
      ))}
    </ul>
  ),
);
