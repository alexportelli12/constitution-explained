import { component$ } from "@qwik.dev/core";
import { LEVELS, SECTIONS, SITE } from "~/content";

const Column = component$<{
  title: string;
  links: readonly { path: string; label: string }[];
}>(({ title, links }) => (
  <nav aria-label={title}>
    <h2 class="text-[0.9375rem] tracking-normal">{title}</h2>
    <ul class="mt-2">
      {links.map(({ path, label }) => (
        <li key={path}>
          <a
            href={path}
            class="inline-block py-1 text-[0.9375rem] text-body no-underline hover:underline"
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  </nav>
));

export const Footer = component$(() => (
  <footer class="night mt-24 overflow-clip !bg-sky sm:mt-32">
    <div class="wrap grid grid-cols-2 gap-x-8 gap-y-10 pt-16 pb-10 sm:pt-20 lg:grid-cols-[2.2fr_1fr_1fr_1fr]">
      <div class="col-span-2 max-w-md text-[0.9375rem] lg:col-span-1">
        <p>
          <strong>An independent educational project.</strong> This is not a
          government website and nothing here is legal advice. The official text
          is on <a href={SITE.official}>legislation.mt</a>, and it always comes
          first.
        </p>
        <p class="mt-4">
          Built by <a href={SITE.author.url}>{SITE.author.name}</a>.
        </p>
      </div>
      <Column title="Read" links={SECTIONS} />
      <Column
        title="Editions to print"
        links={LEVELS.map(({ path, audience }) => ({
          path,
          label: `For ${audience}`,
        }))}
      />
      <Column
        title="This site"
        links={[
          { path: "/about/", label: "About and sources" },
          { path: "/find/", label: "All articles" },
          { path: SITE.repository, label: "Source code" },
        ]}
      />
    </div>
    <img
      src="/art/home.svg"
      alt=""
      width={1640}
      height={620}
      loading="lazy"
      decoding="async"
      class="h-64 w-full object-cover object-[78%_100%] sm:h-auto"
    />
  </footer>
));
