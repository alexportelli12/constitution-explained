import { component$, Slot, sync$ } from "@qwik.dev/core";
import { CloseIcon, ContentsIcon } from "./svgs";

/** The contents beside a page; on narrow screens, a panel behind a button. */
export const Sidebar = component$<{ label: string }>(({ label }) => (
  <div class="contents no-print">
    <button
      type="button"
      popovertarget="contents"
      class="control justify-self-start lg:hidden"
    >
      <ContentsIcon width={18} height={18} /> {label}
    </button>
    <nav
      id="contents"
      popover="auto"
      aria-label={label}
      class="drawer sidebar"
      onClick$={sync$((event: Event, panel: HTMLElement) => {
        if (
          (event.target as Element).closest("a") &&
          panel.matches(":popover-open")
        )
          panel.hidePopover();
      })}
    >
      <div class="mb-3 flex items-center justify-between lg:hidden">
        <p class="font-semibold text-ink">{label}</p>
        <button
          type="button"
          popovertarget="contents"
          popovertargetaction="hide"
          class="icon-control -me-2.5"
          aria-label="Close"
        >
          <CloseIcon />
        </button>
      </div>
      <p class="label mb-2 max-lg:hidden">{label}</p>
      <Slot />
    </nav>
  </div>
));
