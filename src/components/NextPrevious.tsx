import { component$ } from "@qwik.dev/core";
import { ArrowLeftIcon, ArrowRightIcon } from "./svgs";

interface Step {
  href: string;
  label: string;
  title: string;
}

export const NextPrevious = component$<{
  name: string;
  previous?: Step;
  next?: Step;
}>(({ name, previous, next }) => (
  <nav
    aria-label={name}
    class="grid border-t border-rule max-sm:divide-y max-sm:divide-rule sm:grid-cols-2 sm:gap-10"
  >
    {previous && (
      <a href={previous.href} rel="prev" class="step plain-link py-5">
        <span class="label flex items-center gap-2">
          <ArrowLeftIcon width={16} height={16} />
          {previous.label}
        </span>
        <strong class="plain-title">{previous.title}</strong>
      </a>
    )}
    {next && (
      <a
        href={next.href}
        rel="next"
        class="step plain-link py-5 sm:col-start-2 sm:text-end"
      >
        <span class="label flex items-center gap-2 sm:justify-end">
          {next.label}
          <ArrowRightIcon width={16} height={16} />
        </span>
        <strong class="plain-title">{next.title}</strong>
      </a>
    )}
  </nav>
));
