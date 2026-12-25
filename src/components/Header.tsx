import { component$, sync$ } from "@qwik.dev/core";
import { useLocation } from "@qwik.dev/router";
import { SECTIONS, SITE } from "~/content";
import { SearchTrigger } from "./SearchTrigger";
import { CloseIcon, Logo, MenuIcon } from "./svgs";
import { ThemeToggle } from "./ThemeToggle";

export const Header = component$(() => {
  const { url } = useLocation();
  // An article belongs to the chapters.
  const path = url.pathname.replace(/^\/articles\//, "/chapters/");
  const current = (section: string) =>
    path.startsWith(section) ? "page" : undefined;
  const reading = /^\/(chapters\/.|for\/|overview\/|history\/)/.test(path);
  return (
    <header class="site-header">
      <a
        href="#main"
        class="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:bg-ground focus:px-4 focus:py-3"
      >
        Skip to the content
      </a>
      <div class="wrap flex h-full items-center gap-2 lg:gap-8">
        <a
          href="/"
          class="flex min-h-11 items-center gap-2.5 text-[1.0625rem] leading-tight font-semibold tracking-[-0.03em] text-ink no-underline"
        >
          <Logo />
          {SITE.shortName}
        </a>
        <nav aria-label="Main" class="ms-auto max-lg:hidden">
          <ul class="flex gap-7">
            {SECTIONS.map(({ path: to, label }) => (
              <li key={to}>
                <a href={to} aria-current={current(to)} class="menu-link">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div class="flex items-center max-lg:ms-auto sm:gap-1">
          <SearchTrigger />
          <ThemeToggle />
          <button
            type="button"
            popovertarget="menu"
            class="icon-control -me-2.5 lg:hidden"
            aria-label="Menu"
          >
            <MenuIcon />
          </button>
        </div>
      </div>
      {reading && <span class="progress no-print" aria-hidden="true" />}
      <nav
        id="menu"
        popover="auto"
        aria-label="Menu"
        class="drawer"
        onClick$={sync$((event: Event, menu: HTMLElement) => {
          if ((event.target as Element).closest("a")) menu.hidePopover();
        })}
      >
        <div class="flex items-center justify-between">
          <p class="font-semibold text-ink">{SITE.shortName}</p>
          <button
            type="button"
            popovertarget="menu"
            popovertargetaction="hide"
            class="icon-control -me-2.5"
            aria-label="Close the menu"
          >
            <CloseIcon />
          </button>
        </div>
        <ul class="mt-4 border-t border-rule">
          {SECTIONS.map(({ path: to, label }) => (
            <li key={to} class="border-b border-rule">
              <a
                href={to}
                aria-current={current(to)}
                class="block py-4 text-2xl font-medium tracking-tight text-ink no-underline aria-[current=page]:text-link"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
});
