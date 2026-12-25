import { $, component$ } from "@qwik.dev/core";
import { ThemeIcon } from "./svgs";

export const ThemeToggle = component$(() => {
  const toggle = $(() => {
    const root = document.documentElement;
    const dark = root.dataset.theme
      ? root.dataset.theme === "dark"
      : matchMedia("(prefers-color-scheme: dark)").matches;
    const next = dark ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Reason: storage can be switched off; the change still works on this page.
    }
  });
  return (
    <button
      type="button"
      onClick$={toggle}
      class="icon-control"
      aria-label="Switch between light and dark colours"
    >
      <ThemeIcon />
    </button>
  );
});
