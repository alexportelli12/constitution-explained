import { component$ } from "@qwik.dev/core";
import type { DocumentHead } from "@qwik.dev/router";
import { Picture, SearchTrigger } from "~/components";

/** Built like any page, then saved as /404.html by scripts/finish-build.ts. */
export default component$(() => (
  <div class="wrap grid grid-cols-1 gap-x-16 gap-y-8 pt-12 lg:grid-cols-2 lg:items-center lg:pt-20">
    <div>
      <h1>This page does not exist</h1>
      <p class="lead mt-4">
        It may have moved, or the address may have a typing mistake.
      </p>
      <div class="mt-6 max-w-md">
        <SearchTrigger large />
      </div>
      <p class="mt-5">
        Or go to <a href="/chapters/">the chapters</a> or{" "}
        <a href="/">the home page</a>.
      </p>
    </div>
    <Picture
      name="missing"
      alt="A painted luzzu alone on open water, with the sun low behind it."
      first
    />
  </div>
));

export const head: DocumentHead = {
  title: "Page not found | Constitution of Malta, explained",
  meta: [{ name: "robots", content: "noindex" }],
};
