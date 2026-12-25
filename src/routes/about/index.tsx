import { component$ } from "@qwik.dev/core";
import type { DocumentHead } from "@qwik.dev/router";
import { Breadcrumbs } from "~/components";
import { ARTICLES, CHECKED_ON, CONTENT, HOME_PICTURE, SITE } from "~/content";
import { pageHead, type Crumb } from "~/lib";

const crumbs: readonly Crumb[] = [
  { name: "Home", path: "/" },
  { name: "About this site", path: "/about/" },
];

const differing = ARTICLES.filter((a) => a.status !== "same");

export default component$(() => (
  <div class="wrap pt-5 lg:pt-10">
    <Breadcrumbs crumbs={crumbs} />
    <h1 class="mt-3">About this site</h1>
    <div class="prose measure mt-8">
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

      <h2>Where the text comes from</h2>
      <p>
        The legal text is a copy of the Constitution in English. The official
        version is on <a href={SITE.official}>legislation.mt</a>. If the two
        disagree, the official one is right. The Constitution also exists in
        Maltese, and the Maltese text normally counts if the two languages
        differ (<a href="/articles/74/">article 74</a>).
      </p>
      <p>
        The explanations are simpler than the law on purpose, so they leave
        things out. The short summary of each article follows the official text.
      </p>

      <h2 id="check">How our copy compares</h2>
      <p>
        On {CHECKED_ON} we compared every article here with the official text,
        which then included {CONTENT.check.amendedUpTo}.{" "}
        {ARTICLES.length - differing.length} articles say the same thing.{" "}
        {differing.length} do not match, and one official article is missing
        here: article 5A, added in 2025, which says that Valletta is the capital
        city of Malta.
      </p>
      <p>Each of these pages says what is different:</p>
      <ul>
        {differing.map((a) => (
          <li key={a.id}>
            <a href={`/articles/${a.id}/`}>
              Article {a.id}: {a.heading}
            </a>
          </li>
        ))}
      </ul>
      <p>
        The four schedules at the end of the Constitution, with the oaths and
        the list of Commonwealth countries, are not on this site. You can read
        them in the official text.
      </p>

      <h2>The pictures</h2>
      <p>
        The pictures were drawn for this site and share one harbour, one sun and
        one set of colours. They are ideas and not records of real events.
      </p>

      <h2>Your privacy</h2>
      <p>
        The site does not track you. Your reading level and your choice of light
        or dark are kept in your own browser and are not sent anywhere.
      </p>

      <h2>Found a mistake?</h2>
      <p>
        The code and the texts are open. You can{" "}
        <a href={`${SITE.repository}/issues`}>report a mistake on GitHub</a>.
      </p>
    </div>
  </div>
));

export const head: DocumentHead = () =>
  pageHead({
    path: "/about/",
    title: "About this site | Constitution of Malta, explained",
    description:
      "Who made this site, where the text comes from, and which articles do not match the official Constitution of Malta. Independent, and not legal advice.",
    social: "home",
    socialAlt: HOME_PICTURE,
    crumbs,
    page: { "@type": "AboutPage" },
  });
