import { describe, expect, it } from "vitest";
import {
  attributes,
  characters,
  decode,
  element,
  files,
  ORIGIN,
  page,
  pages,
  read,
  textOf,
} from "./site.ts";

const meta = (html: string, name: string): string =>
  decode(
    new RegExp(
      `<meta[^>]*(?:name|property)="${name}"[^>]*content="([^"]*)"`,
    ).exec(html)?.[1] ??
      new RegExp(
        `<meta[^>]*content="([^"]*)"[^>]*(?:name|property)="${name}"`,
      ).exec(html)?.[1] ??
      "",
  );
const title = (html: string): string =>
  textOf(element(html, /<title[^>]*>/)).trim();
const canonical = (html: string): string | undefined =>
  attributes(
    /<link[^>]*rel="canonical"[^>]*>/.exec(html)?.[0] ?? "",
    "href",
  )[0];

interface Node {
  "@type": string | string[];
  [key: string]: unknown;
}
const graph = (html: string): Node[] => {
  const json =
    /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/.exec(
      html,
    )?.[1];
  return (JSON.parse(json ?? "{}") as { "@graph": Node[] })["@graph"];
};
const ofType = (html: string, type: string): Node | undefined =>
  graph(html).find((node) => [node["@type"]].flat().includes(type));

describe("addresses", () => {
  it("keeps every page of the old site", () => {
    const old = [
      "/",
      "/overview/",
      "/chapters/",
      "/history/",
      ..."1 2 3 4 5 6 7 8 9 10 10A 11"
        .split(" ")
        .map((id) => `/chapters/${id}/`),
    ];
    for (const url of old) expect([...pages.keys()]).toContain(url);
  });

  it("sends repealed articles to their place in the chapter", () => {
    const { hosting } = JSON.parse(read("firebase.json")) as {
      hosting: { redirects: { source: string; destination: string }[] };
    };
    for (const { destination } of hosting.redirects) {
      const [url = "", id] = destination.split("#");
      expect(attributes(page(url), "id")).toEqual(
        id ? expect.arrayContaining([id]) : expect.anything(),
      );
    }
    expect(hosting.redirects.map((r) => r.source)).toContain("/articles/25/");
  });

  it("has no link, picture or anchor that leads nowhere", () => {
    const broken: string[] = [];
    const documents = [...pages, ["/404.html", read("dist/404.html")] as const];
    for (const [url, html] of documents) {
      for (const link of [
        ...attributes(html, "href"),
        ...attributes(html, "src"),
      ]) {
        const target = new URL(link, ORIGIN + url);
        if (target.origin !== ORIGIN) continue;
        const found =
          target.pathname === url ? html : pages.get(target.pathname);
        const id = decodeURIComponent(target.hash.slice(1));
        if (found === undefined && !files.includes(target.pathname))
          broken.push(`${url} → ${link}`);
        else if (id && !attributes(found ?? "", "id").includes(id))
          broken.push(`${url} → ${link}`);
      }
    }
    expect(broken).toEqual([]);
  });

  it("has no broken address in the texts for language models", () => {
    const texts = files.filter((file) => /\.(md|txt)$/.test(file));
    expect(texts).toContain("/llms.txt");
    const broken = texts.flatMap((file) =>
      [
        ...read(`dist${file}`).matchAll(
          /https:\/\/constitutionofmalta\.com([^\s)#]*)/g,
        ),
      ]
        .map((match) => match[1] ?? "")
        .filter((url) => !pages.has(url) && !files.includes(url))
        .map((url) => `${file} → ${url}`),
    );
    expect(broken).toEqual([]);
  });

  it("can reach every page by following links from the home page", () => {
    const seen = new Set(["/"]);
    for (const url of seen) {
      for (const link of attributes(page(url), "href")) {
        const target = new URL(link, ORIGIN + url);
        if (target.origin === ORIGIN && pages.has(target.pathname))
          seen.add(target.pathname);
      }
    }
    expect([...pages.keys()].filter((url) => !seen.has(url))).toEqual([]);
  });
});

it("lists every chapter once on the chapters page", () => {
  // Reason: the page is laid out by CHAPTER_GROUPS, where a chapter can be
  // forgotten or repeated without anything else noticing.
  const main = element(page("/chapters/"), /<main[^>]*>/);
  const listed = attributes(main, "href")
    .filter((href) => /^\/chapters\/\w+\/$/.test(href))
    .map((href) => href.split("/")[2]);
  expect(listed).toEqual("1 2 3 4 5 6 7 8 9 10 10A 11".split(" "));
});

describe("search engines", () => {
  it("lists every page in the sitemap, and nothing else", () => {
    const listed = [
      ...read("dist/sitemap.xml").matchAll(/<loc>([^<]*)<\/loc>/g),
    ].map((m) => (m[1] ?? "").replace(ORIGIN, ""));
    expect(listed.toSorted()).toEqual([...pages.keys()].toSorted());
    expect(read("dist/robots.txt")).toContain(`Sitemap: ${ORIGIN}/sitemap.xml`);
  });

  it("dates every page no earlier than its legal text, and never ahead", () => {
    const sitemap = new Map(
      [
        ...read("dist/sitemap.xml").matchAll(
          /<loc>([^<]*)<\/loc><lastmod>([^<]*)<\/lastmod>/g,
        ),
      ].map((m) => [m[1], m[2] ?? ""]),
    );
    const { checkedOn } = JSON.parse(read("content/official-check.json")) as {
      checkedOn: string;
    };
    for (const [url, html] of pages) {
      const date = sitemap.get(ORIGIN + url) ?? "";
      expect(date, url).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(date >= checkedOn, `${url}: ${date}`).toBe(true);
      expect(Date.parse(date), url).toBeLessThanOrEqual(Date.now());
      const described = graph(html).find(
        (node) => node["@id"] === ORIGIN + url,
      );
      expect(described?.dateModified, url).toBe(date);
    }
  });

  it("gives every page its own title, description, address and card", () => {
    const titles = new Set<string>();
    const descriptions = new Set<string>();
    const cards = new Set<string>();
    for (const [url, html] of pages) {
      titles.add(title(html));
      const description = meta(html, "description");
      descriptions.add(description);
      expect(description.length, `${url}: ${description}`).toBeGreaterThan(60);
      expect(description.length, `${url}: ${description}`).toBeLessThan(200);
      expect(canonical(html), url).toBe(ORIGIN + url);
      expect(meta(html, "og:url"), url).toBe(ORIGIN + url);
      const card = meta(html, "og:image").replace(ORIGIN, "");
      cards.add(card);
      expect(files, url).toContain(card);
      expect(html.match(/<h1\b/g), url).toHaveLength(1);
      expect(meta(html, "robots"), url).not.toContain("noindex");
    }
    expect(titles.size).toBe(pages.size);
    expect(descriptions.size).toBe(pages.size);
    expect(cards.size).toBe(pages.size);
  });

  it("keeps the page for wrong addresses out of the index", () => {
    expect(meta(read("dist/404.html"), "robots")).toBe("noindex");
  });
});

it("carries its styles in the page, so the first paint is never half a page", () => {
  // Reason: Qwik goes back to a separate file without a word once the styles
  // outgrow `inlineStylesUpToBytes` in vite.config.ts.
  const without = [...pages]
    .filter(
      ([, html]) =>
        /<link[^>]*rel="stylesheet"/.test(html) || !/<style\b/.test(html),
    )
    .map(([url]) => url);
  expect(without).toEqual([]);
});

describe("structured data", () => {
  it("describes the same page that the visitor sees", () => {
    for (const [url, html] of pages) {
      const described = graph(html).find(
        (node) => node["@id"] === ORIGIN + url,
      );
      expect(described?.name, url).toBe(title(html));
      expect(described?.description, url).toBe(meta(html, "description"));
    }
  });

  it("has breadcrumbs that match the visible ones and lead to real pages", () => {
    for (const [url, html] of pages) {
      if (url === "/") continue;
      const list = ofType(html, "BreadcrumbList")?.itemListElement as {
        name: string;
        item: string;
      }[];
      const visible = textOf(
        element(html, /<nav[^>]*aria-label="Breadcrumb"[^>]*>/),
      );
      for (const { name, item } of list) {
        expect(visible, url).toContain(name);
        expect([...pages.keys()], url).toContain(item.replace(ORIGIN, ""));
      }
      expect(list.at(-1)?.item, url).toBe(ORIGIN + url);
    }
  });

  it("only claims questions and answers that are on the page", () => {
    const html = page("/questions/");
    const shown = characters(textOf(html));
    const questions = ofType(html, "FAQPage")?.mainEntity as {
      name: string;
      acceptedAnswer: { text: string };
    }[];
    expect(questions.length).toBeGreaterThan(20);
    for (const { name, acceptedAnswer } of questions) {
      expect(shown).toContain(characters(name));
      expect(shown).toContain(characters(acceptedAnswer.text));
    }
  });

  it("names the State's text, and not this site, as the Constitution", () => {
    for (const [url, html] of pages) {
      expect(ofType(html, "Legislation")?.url, url).toBe(
        "https://legislation.mt/eli/const/eng",
      );
    }
  });
});
