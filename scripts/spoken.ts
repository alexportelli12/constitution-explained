/** What the voice says: the same words as on the page, made easy to say. */
import { CHAPTERS } from "../src/content/chapters.ts";
import { LEVELS } from "../src/content/levels.ts";
import type { SiteContent } from "../src/models/index.ts";

export interface Reading {
  /** Also the name of the recording, such as "chapter-4-citizen". */
  id: string;
  text: string;
}

const ENTITIES: Readonly<Record<string, string>> = {
  "&amp;": "and",
  "&lt;": "less than",
  "&gt;": "more than",
  "&quot;": '"',
  "&#39;": "'",
};

/** A line without a full stop would run into the next one. */
const closed = (line: string): string =>
  /[.!?:…]["”’']?$/.test(line) ? line : `${line.replace(/[,;]$/, "")}.`;

export const sayable = (html: string): string =>
  html
    // Reason: "(article 33)" helps a reader to look things up, but it breaks a
    // story that is being told.
    .replace(/ ?<span class="cite">.*?<\/span>/g, "")
    .replace(/ \(Article <a[^>]*>\w+<\/a>\)(?=<\/h)|\s*<sup>.*?<\/sup>/g, "")
    .replace(/<\/(?:h\d|p|li|ul|ol)>|<ul|<ol|<br/g, "\n$&")
    .replace(/<[^>]*>/g, "")
    .replace(/&(?:amp|lt|gt|quot|#39);/g, (entity) => ENTITIES[entity] ?? "")
    .replace(/(\d) ?[–-] ?(\d)/g, "$1 to $2")
    .replace(/ ?— ?/g, ", ")
    .replace(/\bChapter XA\b/g, "Chapter 10A")
    .replace(
      /\bChapter (I{1,3}|IV|V|XI)\b/g,
      (_, n: string) =>
        `Chapter ${CHAPTERS.find(({ numeral }) => numeral === n)?.id}`,
    )
    .replace(/\b(?:World War II|WWII)\b/g, "the Second World War")
    .replace(/\bGeorge VI\b/g, "George the Sixth")
    .replace(/\bElizabeth II\b/g, "Elizabeth the Second")
    .replace(/\be\.g\./g, "for example")
    .split("\n")
    .map((line) => line.replace(/\s+/g, " ").trim())
    .filter((line) => /\p{L}/u.test(line))
    .map(closed)
    .join("\n\n");

export const readings = (content: SiteContent): Reading[] => [
  ...LEVELS.flatMap(({ id: level }) => [
    {
      id: `overview-${level}`,
      text: `What is the Constitution?\n\n${sayable(content.overview[level])}`,
    },
    ...CHAPTERS.map(({ id, title }) => ({
      id: `chapter-${id}-${level}`,
      text: `Chapter ${id}. ${title}.\n\n${sayable(content.explain[id]?.[level] ?? "")}`,
    })),
    ...content.eras.map(({ slug, title, html }) => ({
      id: `${slug}-${level}`,
      text: `${title}.\n\n${sayable(html[level])}`,
    })),
  ]),
  ...content.articles
    .filter(({ repealed }) => !repealed)
    .map(({ id, heading, plain }) => ({
      id: `article-${id}`,
      text: `Article ${id}. ${heading}.\n\n${plain}`,
    })),
];
