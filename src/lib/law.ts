import type { LawLine, LawLineLevel } from "../models/index.ts";

/**
 * Reads the legal text exactly as it is written in `content/legal/`:
 *
 *     ### Article 7 - Right to work
 *     (1) A paragraph.
 *     - (a) A line below it, and two more spaces for each level further down.
 *
 * No word is dropped or added: `tests/content.test.ts` compares the result
 * with the files.
 */

const HEADING = /^(#+)\s+(.*)$/;
const ARTICLE = /^Article\s+(\d+[A-Z]*)((?:\s+and\s+\d+)?)(?:\s+-\s+(.*))?$/;

export interface RawArticle {
  id: string;
  heading: string;
  part?: string;
  body: string;
}

export const splitArticles = (markdown: string): RawArticle[] => {
  const articles: RawArticle[] = [];
  let part: string | undefined;
  let body: string[] = [];
  let current: Omit<RawArticle, "body"> | undefined;

  const close = () => {
    if (current) articles.push({ ...current, body: body.join("\n").trim() });
    current = undefined;
    body = [];
  };

  for (const line of markdown.split("\n")) {
    const heading = HEADING.exec(line)?.[2]?.trim();
    if (heading === undefined) {
      if (current) body.push(line);
      continue;
    }
    close();
    const article = ARTICLE.exec(heading);
    if (article?.[1]) {
      current = {
        id: article[1],
        heading: article[3] ?? `Articles ${article[1]}${article[2] ?? ""}`,
        ...(part ? { part } : {}),
      };
    } else if (/^PART \d+$/i.test(heading)) {
      part = heading.replace(/^PART/i, "Part");
    } else if (part && !part.includes(":")) {
      part = `${part}: ${heading}`;
    }
  }
  close();
  return articles;
};

const LINE = /^( *)(- )?(?:(\(\w{1,4}\)) )?(.*)$/;
const LEVELS: readonly LawLineLevel[] = [0, 1, 2, 3];

export const parseLaw = (body: string): LawLine[] =>
  body
    .split("\n")
    .filter((line) => line.trim())
    .map((line) => {
      const [, spaces = "", dash, marker, text = ""] = LINE.exec(line) ?? [];
      const level = LEVELS[dash ? spaces.length / 2 + 1 : 0];
      if (level === undefined) throw new Error(`Wrong indent: "${line}"`);
      return { level, ...(marker ? { marker } : {}), text };
    });
