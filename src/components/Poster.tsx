import { component$ } from "@qwik.dev/core";
import { chapterLines } from "~/content";
import type { Chapter } from "~/models";
import { Crop } from "./Crop";
import { Lines } from "./Lines";
import { ArrowRightIcon } from "./svgs";

interface PosterProps {
  chapter: Chapter;
  /** Lies down where there is room: words on the left, open sky between. */
  wide?: boolean;
  /** Says why it is here, such as "Next chapter". */
  label?: string;
  rel?: "next";
  first?: boolean;
}

/**
 * A chapter as a poster: the sky of its picture goes up behind the words. The
 * picture travels to the chapter page.
 */
export const Poster = component$<PosterProps>(
  ({ chapter, wide, label, rel, first }) => (
    <div class={wide ? "poster-room" : "h-full"}>
      <a
        href={`/chapters/${chapter.id}/`}
        rel={rel}
        class={["poster plain-link", wide && "poster-wide"]}
      >
        <span class="poster-words">
          <span class="poster-label label">
            {label ?? `Chapter ${chapter.id}`}
            <ArrowRightIcon width={20} height={20} class="text-ink" />
          </span>
          <strong class="poster-title plain-title">{chapter.title}</strong>
          <span class="poster-lines">
            <Lines lines={chapterLines(chapter)} />
          </span>
        </span>
        {wide && (
          <img
            src={`/art/chapter-${chapter.id}-wide.svg`}
            alt=""
            width={1600}
            height={400}
            class="poster-far"
            loading="lazy"
            decoding="async"
          />
        )}
        <Crop chapter={chapter.id} class="aspect-[3/2]" first={first} />
      </a>
    </div>
  ),
);
