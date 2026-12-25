import { component$ } from "@qwik.dev/core";
import { chapterLines } from "~/content";
import type { Chapter } from "~/models";
import { Crop } from "./Crop";
import { Lines } from "./Lines";
import { ArrowRightIcon } from "./svgs";

/** The way on at the end of a chapter. Its picture travels to the next page. */
export const NextChapter = component$<{ chapter: Chapter }>(({ chapter }) => (
  <a
    href={`/chapters/${chapter.id}/`}
    rel="next"
    class="next plain-link grid items-center gap-x-10 rounded-[1.5rem] bg-sky p-4 sm:grid-cols-[5fr_6fr]"
  >
    <Crop chapter={chapter.id} class="aspect-[3/2]" quiet />
    <span class="block p-3 sm:py-6 sm:pe-8">
      <span class="label block">Next chapter</span>
      <strong class="plain-title mt-2 block text-section leading-[1.1] font-[560] tracking-[-0.034em] [font-stretch:110%]">
        {chapter.title}
      </strong>
      <span class="mt-3 block">
        <Lines lines={chapterLines(chapter)} />
      </span>
      <ArrowRightIcon class="mt-5 text-ink" />
    </span>
  </a>
));
