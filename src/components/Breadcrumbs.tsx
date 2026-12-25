import { component$ } from "@qwik.dev/core";
import type { Crumb } from "~/lib";

/** The last crumb is the page itself, so it is text and not a link. */
export const Breadcrumbs = component$<{ crumbs: readonly Crumb[] }>(
  ({ crumbs }) => (
    <nav aria-label="Breadcrumb" class="label">
      <ol class="flex flex-wrap items-center gap-x-2">
        {crumbs.map((crumb, i) => (
          <li key={crumb.path} class="flex items-center gap-x-2">
            {i > 0 && <span aria-hidden="true">›</span>}
            {i < crumbs.length - 1 ? (
              <a
                href={crumb.path}
                class="inline-block py-1.5 text-soft no-underline hover:underline"
              >
                {crumb.short ? (
                  <>
                    <span class="sm:hidden">{crumb.short}</span>
                    <span class="max-sm:hidden">{crumb.name}</span>
                  </>
                ) : (
                  crumb.name
                )}
              </a>
            ) : (
              <span aria-current="page" class="py-1.5">
                {crumb.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  ),
);
