import {
  $,
  component$,
  sync$,
  useSignal,
  useVisibleTask$,
} from "@qwik.dev/core";
import { search, type FindEntry } from "~/lib";
import { CloseIcon, SearchIcon } from "./svgs";

interface FindBoxProps {
  id: string;
  /** Inside the search window, where the list scrolls under the box. */
  window?: boolean;
}

const START: readonly Omit<FindEntry, "text">[] = [
  {
    path: "/chapters/4/",
    title: "Chapter 4: Fundamental Rights and Freedoms",
    kind: "Chapter",
    summary: "",
  },
  {
    path: "/chapters/6/",
    title: "Chapter 6: Parliament",
    kind: "Chapter",
    summary: "",
  },
  {
    path: "/questions/#can-the-police-search-my-home",
    title: "Can the police search my home?",
    kind: "Question",
    summary: "",
  },
  {
    path: "/questions/#how-old-must-i-be-to-vote",
    title: "How old must I be to vote?",
    kind: "Question",
    summary: "",
  },
];

/** A chapter is found faster by its picture than by its number. */
const pictureOf = (path: string): string | undefined => {
  const id = /^\/chapters\/(\w+)\/$/.exec(path)?.[1];
  return id && `/art/chapter-${id}.svg`;
};

export const FindBox = component$<FindBoxProps>(({ id, window: inWindow }) => {
  const query = useSignal("");
  const entries = useSignal<FindEntry[]>();
  const results = useSignal<FindEntry[]>([]);
  const failed = useSignal(false);

  const run = $(async (text: string) => {
    query.value = text;
    if (!entries.value) {
      try {
        const response = await fetch("/find.json");
        entries.value = (await response.json()) as FindEntry[];
        failed.value = false;
      } catch {
        failed.value = true;
        return;
      }
    }
    results.value = search(entries.value, query.value);
  });

  // Reason: a link such as /find/?q=vote has to show its results on arrival.
  // eslint-disable-next-line qwik/no-use-visible-task
  useVisibleTask$(async () => {
    if (inWindow) return;
    const asked = new URLSearchParams(location.search).get("q");
    if (asked) await run(asked);
  });

  const asked = query.value.trim() !== "";
  return (
    <div
      class={inWindow ? "contents" : ""}
      onKeyDown$={sync$((event: KeyboardEvent, box: HTMLElement) => {
        const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
        if (!step) return;
        event.preventDefault();
        const stops = [
          ...box.querySelectorAll<HTMLElement>("input, a[data-result]"),
        ];
        const here = stops.indexOf(document.activeElement as HTMLElement);
        stops[Math.min(stops.length - 1, Math.max(0, here + step))]?.focus();
      })}
    >
      <form
        role="search"
        preventdefault:submit
        onSubmit$={() => run(query.value)}
        class={
          inWindow
            ? "flex items-center gap-3 border-b border-rule ps-5 pe-2"
            : "search-field max-w-2xl px-4"
        }
      >
        <SearchIcon class="shrink-0 text-soft" width={20} height={20} />
        <input
          id={id}
          name="q"
          type="search"
          autocomplete="off"
          autofocus={inWindow}
          aria-label="Search by word, question or article number"
          placeholder="Search by word, question or article number"
          value={query.value}
          onInput$={(_, input) => run(input.value)}
          class="min-h-14 w-full min-w-0 bg-transparent text-[1.0625rem] text-ink outline-none placeholder:text-soft [&::-webkit-search-cancel-button]:hidden"
        />
        {inWindow && (
          <button
            type="button"
            data-close
            class="icon-control shrink-0"
            aria-label="Close search"
          >
            <CloseIcon />
          </button>
        )}
      </form>
      <div class={inWindow ? "overflow-y-auto p-2" : "mt-3 max-w-2xl"}>
        <p role="status" class={["label px-3", asked ? "py-2" : ""]}>
          {failed.value &&
            "The list could not be loaded. Check your connection and try again."}
          {!failed.value &&
            asked &&
            entries.value &&
            (results.value.length
              ? `${results.value.length} ${results.value.length === 1 ? "result" : "results"}`
              : "Nothing found. Try a shorter or simpler word.")}
        </p>
        {inWindow && !asked && (
          <p class="label px-3 pt-2 pb-1">Try one of these</p>
        )}
        <ul>
          {(asked ? results.value : inWindow ? START : []).map((entry) => (
            <li key={entry.path}>
              <a
                href={entry.path}
                data-result
                class="plain-link flex items-center gap-4 rounded-xl px-3 py-2.5 hover:bg-wash focus-visible:bg-wash"
              >
                {pictureOf(entry.path) && (
                  <img
                    src={pictureOf(entry.path)}
                    alt=""
                    width={78}
                    height={52}
                    class="shrink-0 rounded-lg"
                  />
                )}
                <span class="min-w-0 grow">
                  <span class="flex items-baseline justify-between gap-4">
                    <strong class="plain-title">{entry.title}</strong>
                    {entry.kind !== "Chapter" && (
                      <span class="label shrink-0">{entry.kind}</span>
                    )}
                  </span>
                  {entry.summary && (
                    <span class="line-clamp-2 text-[0.9375rem] leading-normal">
                      {entry.summary}
                    </span>
                  )}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
});
