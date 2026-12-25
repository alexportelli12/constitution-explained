import { component$ } from "@qwik.dev/core";
import type { DocumentHead } from "@qwik.dev/router";
import { Breadcrumbs, Spot } from "~/components";
import { ARTICLES, CHECKED_ON, CONTENT, HOME_PICTURE, SITE } from "~/content";
import { pageHead, type Crumb } from "~/lib";

const crumbs: readonly Crumb[] = [
  { name: "Home", path: "/" },
  { name: "About this site", path: "/about/" },
];

export default component$(() => (
  <div class="wrap pt-6 lg:pt-12">
    <Breadcrumbs crumbs={crumbs} />
    <h1 class="mt-3">About this site</h1>
    <div class="prose mt-8 max-w-3xl">
      <p>
        This site helps people in Malta to read and understand their
        Constitution. It is free, it has no advertising, and it takes no
        political side.
      </p>
      <p>
        It is an independent project, built by{" "}
        <a href={SITE.author.url}>{SITE.author.name}</a>. It is not a government
        website, and nothing here is legal advice. If you have a legal problem,
        speak to a lawyer.
      </p>

      <section class="part">
        <Spot name="constitution" />
        <h2>Where the text comes from</h2>
        <p>
          The legal text is the Constitution in English, copied from the
          official version on <a href={SITE.official}>legislation.mt</a>. If the
          two disagree, the official one is right. The Constitution also exists
          in Maltese, and the Maltese text normally counts if the two languages
          differ (<a href="/articles/74/">article 74</a>).
        </p>
        <p>
          The explanations are simpler than the law on purpose, so they leave
          things out. The short summary of each article follows the official
          text.
        </p>
      </section>

      <section class="part">
        <Spot name="calendar" />
        <h2 id="check">How up to date it is</h2>
        <p>
          On {CHECKED_ON} we took all {ARTICLES.length} articles and the four{" "}
          <a href="/schedules/">schedules</a> from the official text, which then
          included {CONTENT.check.amendedUpTo}, and compared the two letter by
          letter. A few printing mistakes were put right, and nothing else was
          changed. Parliament can change the Constitution at any time, so look
          at the official text for anything that matters.
        </p>
      </section>

      <section class="part">
        <Spot name="boat" />
        <h2>The pictures</h2>
        <p>
          The pictures were drawn for this site and share one harbour, one sun
          and one set of colours. They are ideas and not records of real events.
        </p>
      </section>

      <section class="part">
        <Spot name="voice" />
        <h2>The voice</h2>
        <p>
          The recordings behind the “Listen” buttons are made by a computer
          voice, from the same words that you see on the page. It can get a
          Maltese name wrong. If it does, please tell us.
        </p>
      </section>

      <section class="part">
        <Spot name="shield" />
        <h2>Your privacy</h2>
        <p>
          The site does not track you. Your reading level and your choice of
          light or dark are kept in your own browser and are not sent anywhere.
        </p>
      </section>

      <section class="part">
        <Spot name="note" />
        <h2>Found a mistake?</h2>
        <p>
          The code and the texts are open. You can{" "}
          <a href={`${SITE.repository}/issues`}>report a mistake on GitHub</a>.
        </p>
      </section>
    </div>
  </div>
));

export const head: DocumentHead = () =>
  pageHead({
    path: "/about/",
    title: "About this site | Constitution of Malta, explained",
    description:
      "Who made this site, where the text comes from, and when it was last compared with the official Constitution of Malta. Independent, and not legal advice.",
    social: "home",
    socialAlt: HOME_PICTURE,
    crumbs,
    page: { "@type": "AboutPage" },
  });
