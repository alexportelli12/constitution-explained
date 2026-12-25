import { component$ } from "@qwik.dev/core";
import { CHAPTERS } from "~/content";

/** All twelve chapters, for the sidebar. */
export const ChapterToc = component$<{ current?: string; anchors?: boolean }>(
  ({ current, anchors }) => (
    <ol class="toc">
      {CHAPTERS.map(({ id, title }) => (
        <li key={id}>
          <a
            href={anchors ? `#chapter-${id}` : `/chapters/${id}/`}
            aria-current={id === current ? "page" : undefined}
          >
            <span>{id}</span>
            <span>{title}</span>
          </a>
        </li>
      ))}
    </ol>
  ),
);
