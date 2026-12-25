import { describe, expect, it } from "vitest";
import fs from "node:fs";
import {
  characters,
  decode,
  element,
  page,
  read,
  root,
  textOf,
} from "./site.ts";

const CHAPTERS = "1 2 3 4 5 6 7 8 9 10 10A 11".split(" ");
const LEVELS = ["5-year-old", "10-year-old", "15-year-old", "citizen"];
const REPEALED = ["25", "26", "27", "28", "30", "31"];

/** Article numbers and bodies, found without the code that builds the site. */
const articlesIn = (chapter: string) =>
  read(`content/legal/${chapter}.md`)
    .split(/^(?=#+ )/m)
    .flatMap((section) => {
      const [title = "", ...body] = section.split("\n");
      const id = /^#+ Article (\d+[A-Z]*)/.exec(title)?.[1];
      return id ? [{ id, title, body: body.join("\n") }] : [];
    });

const LAW = /<div[^>]*class="law\b[^>]*>/;

const lawOnPage = (chapter: string, id: string): string =>
  REPEALED.includes(id)
    ? element(
        element(
          page(`/chapters/${chapter}/`),
          new RegExp(`<li id="article-${id}"[^>]*>`),
        ),
        LAW,
      )
    : element(page(`/articles/${id}/`), LAW);

it("quotes each reading level on the home page from its real text", () => {
  // Reason: the lines are copied by hand into src/content/levels.ts, so a new
  // edition of chapter 4 would leave the home page quoting words that are gone.
  const home = page("/");
  for (const level of LEVELS) {
    const quote = characters(
      textOf(
        element(home, new RegExp(`<strong[^>]*data-voice="${level}"[^>]*>`)),
      ).split("”")[0] ?? "",
    );
    expect(quote.length, level).toBeGreaterThan(20);
    expect(characters(read(`content/explain/${level}/4.md`)), level).toContain(
      quote,
    );
  }
});

describe("legal text", () => {
  it("finds the whole Constitution", () => {
    expect(CHAPTERS.flatMap(articlesIn)).toHaveLength(137);
  });

  it.each(CHAPTERS)("shows every letter and digit of chapter %s", (chapter) => {
    for (const { id, body } of articlesIn(chapter)) {
      expect(characters(textOf(lawOnPage(chapter, id))), `article ${id}`).toBe(
        characters(body),
      );
    }
  });

  it.each(CHAPTERS)("keeps every heading of chapter %s", (chapter) => {
    for (const { id, title } of articlesIn(chapter).filter(
      (a) => !REPEALED.includes(a.id),
    )) {
      const heading = characters(
        textOf(element(page(`/articles/${id}/`), /<h1[^>]*>/)),
      );
      expect(heading, `article ${id}`).toBe(characters(title));
    }
  });

  it.each(CHAPTERS)(
    "is complete in the Markdown copy of chapter %s",
    (chapter) => {
      const copy = characters(read(`dist/chapters/${chapter}.md`));
      for (const { id, body } of articlesIn(chapter)) {
        expect(copy.includes(characters(body)), `article ${id}`).toBe(true);
        if (REPEALED.includes(id)) continue;
        const own = characters(read(`dist/articles/${id}.md`));
        expect(own.includes(characters(body)), `articles/${id}.md`).toBe(true);
      }
    },
  );

  it("warns on exactly the articles that do not match the official text", () => {
    const { articles } = JSON.parse(read("content/official-check.json")) as {
      articles: Record<string, { note: string }>;
    };
    const warned = CHAPTERS.flatMap(articlesIn)
      .filter(({ id }) => !REPEALED.includes(id))
      .filter(({ id }) => /id="check-title"/.test(page(`/articles/${id}/`)))
      .map(({ id }) => id);
    expect(warned.sort()).toEqual(Object.keys(articles).sort());
    for (const [id, { note }] of Object.entries(articles)) {
      expect(textOf(page(`/articles/${id}/`))).toContain(note);
    }
  });
});

describe("explanations", () => {
  const levelText = (html: string, level: string): string =>
    characters(
      [
        ...html.matchAll(
          new RegExp(`<div[^>]*data-level="${level}"[^>]*>`, "g"),
        ),
      ]
        .map((match) => textOf(element(html.slice(match.index), /<div[^>]*>/)))
        .join(" "),
    );
  /** The title is left out because the page has its own. */
  const paragraphs = (file: string): string[] =>
    read(file)
      .replace(/^# .*$/m, "")
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(/\]\([^)]*\)/g, "]")
      .split("\n")
      .map((line) => characters(decode(line.replace(/^\s*\d+\.\s/, ""))))
      .filter(Boolean);

  it.each(LEVELS)("are complete on every page for the level %s", (level) => {
    const audience = level === "citizen" ? "adults" : `${level}s`;
    const all = levelText(page(`/for/${audience}/`), level);
    for (const chapter of CHAPTERS) {
      const shown = levelText(page(`/chapters/${chapter}/`), level);
      for (const line of paragraphs(`content/explain/${level}/${chapter}.md`)) {
        expect(shown.includes(line), `chapter ${chapter}: ${line}`).toBe(true);
        expect(
          all.includes(line),
          `/for/${audience}/ ${chapter}: ${line}`,
        ).toBe(true);
      }
    }
    for (const name of ["overview", "history"]) {
      const html = page(`/${name}/`);
      const shown = (
        characters(textOf(html)) + levelText(html, level)
      ).toLowerCase();
      for (const line of paragraphs(`content/${name}/${level}.md`)) {
        expect(shown.includes(line.toLowerCase()), `${name}: ${line}`).toBe(
          true,
        );
      }
    }
  });

  it.each([
    "/overview/",
    "/history/",
    ...CHAPTERS.map((c) => `/chapters/${c}/`),
  ])("offers the four levels that old links use on %s", (url) => {
    const values = [
      ...page(url).matchAll(/<input[^>]*name="level"[^>]*>/g),
    ].map(([input]) => /value="([^"]*)"/.exec(input)?.[1]);
    expect(values).toEqual(LEVELS);
  });
});

it("has a picture for every chapter and every part of the history", () => {
  const pictures = fs.readdirSync(`${root}/dist/art`);
  for (const chapter of CHAPTERS)
    expect(pictures).toContain(`chapter-${chapter}.svg`);
  const eras = [
    ...page("/history/").matchAll(/<section[^>]*id="([^"]+)"/g),
  ].map((m) => m[1]);
  expect(eras).toHaveLength(5);
  for (const era of eras) expect(pictures).toContain(`${era}.svg`);
});
