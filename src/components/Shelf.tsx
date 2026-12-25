import { component$, sync$ } from "@qwik.dev/core";
import { CHAPTERS, chapterLines } from "~/content";
import { Crop } from "./Crop";
import { Lines } from "./Lines";
import { ArrowLeftIcon, ArrowRightIcon } from "./svgs";

/** The twelve chapters side by side, to swipe or step through. */
export const Shelf = component$(() => (
  <>
    <div class="wrap mb-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
      <div class="max-w-2xl">
        <h2 id="chapters" class="text-title">
          Twelve chapters
        </h2>
        <p class="lead mt-4">
          From the flag to the courts. Open one to see what it means for you.
        </p>
      </div>
      <div class="flex items-center gap-2">
        <a href="/chapters/" class="control">
          See all chapters
        </a>
        {[-1, 1].map((way) => (
          <button
            key={way}
            type="button"
            data-way={way}
            aria-label={way < 0 ? "Earlier chapters" : "Later chapters"}
            class="control w-11 justify-center !px-0 max-sm:hidden"
            onClick$={sync$((_: Event, button: HTMLElement) => {
              const shelf = document.getElementById("shelf");
              shelf?.scrollBy({
                left: Number(button.dataset.way) * shelf.clientWidth * 0.7,
              });
            })}
          >
            {way < 0 ? (
              <ArrowLeftIcon width={18} height={18} />
            ) : (
              <ArrowRightIcon width={18} height={18} />
            )}
          </button>
        ))}
      </div>
    </div>
    <ol id="shelf" class="shelf motion-safe:scroll-smooth">
      {CHAPTERS.map((chapter) => {
        const { id, title } = chapter;
        return (
          <li key={id}>
            <a href={`/chapters/${id}/`} class="plain-link block">
              <Crop chapter={id} class="aspect-square" />
              <span class="mt-4 grid grid-cols-[auto_1fr] gap-x-3">
                <span class="text-[1.1875rem] leading-snug text-soft">
                  {id}
                </span>
                <span>
                  <strong class="plain-title block text-[1.1875rem] leading-snug tracking-tight">
                    {title}
                  </strong>
                  <span class="mt-1.5 block text-[0.9375rem] leading-normal">
                    <Lines lines={chapterLines(chapter)} />
                  </span>
                </span>
              </span>
            </a>
          </li>
        );
      })}
    </ol>
  </>
));
