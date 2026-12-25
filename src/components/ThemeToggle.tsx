import { $, component$ } from "@qwik.dev/core";
import { ThemeIcon } from "./svgs";

export const ThemeToggle = component$(() => {
  const toggle = $(async () => {
    const root = document.documentElement;
    const dark = root.dataset.theme
      ? root.dataset.theme === "dark"
      : matchMedia("(prefers-color-scheme: dark)").matches;
    const next = dark ? "light" : "dark";
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Reason: storage can be switched off; the change still works on this page.
    }
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still || !("startViewTransition" in document)) {
      root.dataset.theme = next;
      return;
    }
    // Night falls from the top of the page, and day comes up from the bottom.
    root.dataset.turning = "";
    const turn = document.startViewTransition(() => {
      root.dataset.theme = next;
    });
    try {
      await turn.finished;
    } finally {
      delete root.dataset.turning;
    }
  });
  return (
    <button
      type="button"
      onClick$={toggle}
      class="icon-control theme-toggle"
      aria-label="Switch between light and dark colours"
    >
      <ThemeIcon />
    </button>
  );
});
