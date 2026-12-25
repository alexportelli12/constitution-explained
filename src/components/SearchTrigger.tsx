import { component$, sync$ } from "@qwik.dev/core";
import { SearchIcon } from "./svgs";

/**
 * Looks like a search box and opens the search window. It is a link to the
 * search page, so it still works when a browser cannot open the window.
 */
export const SearchTrigger = component$<{ large?: boolean }>(({ large }) => (
  <a
    href="/find/"
    preventdefault:click
    onClick$={sync$(() => {
      const box = document.getElementById("search");
      if (box instanceof HTMLDialogElement) box.showModal();
    })}
    aria-label="Search the Constitution"
    class={
      large
        ? "search-field min-h-15 w-full px-6 text-[1.0625rem] shadow-[0_1rem_2.5rem_-1rem_rgb(16_47_71/0.35)] border-transparent"
        : "search-field max-sm:icon-control max-sm:justify-center max-sm:border-0 max-sm:text-ink min-h-10 bg-transparent px-4 text-[0.9375rem] sm:me-1 sm:w-44"
    }
  >
    <SearchIcon width={large ? 22 : 20} height={large ? 22 : 20} />
    <span class={large ? "truncate" : "max-sm:hidden"}>
      {large ? "Search a word, question or article" : "Search"}
    </span>
    <kbd
      class="shortcut ms-auto font-sans text-[0.8125rem] whitespace-nowrap max-sm:hidden"
      aria-hidden="true"
    />
  </a>
));
