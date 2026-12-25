import { component$, sync$, useOnDocument } from "@qwik.dev/core";
import { FindBox } from "./FindBox";

/** The search window, on every page. Ctrl K or ⌘K opens it. */
export const SearchDialog = component$(() => {
  useOnDocument(
    "keydown",
    sync$((event: KeyboardEvent) => {
      if (!(event.ctrlKey || event.metaKey) || event.key !== "k") return;
      const box = document.getElementById("search");
      if (!(box instanceof HTMLDialogElement)) return;
      event.preventDefault();
      if (!box.open) box.showModal();
    }),
  );
  return (
    <dialog
      id="search"
      aria-label="Search the Constitution"
      onClick$={sync$((event: Event, box: HTMLDialogElement) => {
        const at = event.target as Element;
        if (at === box || at.closest("a, [data-close]")) box.close();
      })}
      class="mx-auto mt-[8vh] mb-auto max-h-[80vh] w-[min(42rem,100%-1.5rem)] overflow-hidden rounded-frame border border-rule bg-ground text-body shadow-2xl"
    >
      <div class="flex max-h-[80vh] flex-col">
        <FindBox id="search-text" window />
      </div>
    </dialog>
  );
});
