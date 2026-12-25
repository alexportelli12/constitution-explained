import type { LawLine, LawLineLevel } from "../models/index.ts";

/**
 * Reads the legal text exactly as it is written in `content/legal/`.
 *
 * The files use three different numbering styles: Markdown lists, "(1)" at the
 * start of a line, and "a." inside a list. This turns all three into the same
 * lines, and never drops or adds a word: `tests/content.test.ts` compares the
 * result with the files.
 */

const HEADING = /^(#+)\s+(.*)$/;
const ARTICLE = /^Article\s+(\d+[A-Z]*)((?:\s+and\s+\d+)?)\s*[.\-–]?\s*(.*)$/;

export interface RawArticle {
  id: string;
  heading: string;
  part?: string;
  body: string;
}

const tidyHeading = (heading: string) => heading.replace(/\.$/, "").trim();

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
      const title = tidyHeading(article[3] ?? "");
      current = {
        id: article[1],
        heading: title || `Articles ${article[1]}${article[2] ?? ""}`,
        ...(part ? { part } : {}),
      };
    } else if (/^PART \d+$/i.test(heading)) {
      part = heading.replace(/^PART/i, "Part");
    } else if (part && !part.includes(":")) {
      part = `${part}: ${tidyHeading(heading)}`;
    }
  }
  close();
  return articles;
};

const DIGIT = /^\((\d+)\)\s+/;
const LETTER = /^\(([a-z]{1,3})\)\s+/;
const CAPITAL = /^\(([A-Z])\)\s+/;
const ROMAN = /^(?:i{1,3}|iv|vi{0,3}|ix|x)$/;

/** Is this "(i)" the letter after "(h)", or the first of a new Roman list? */
const isRoman = (mark: string, lastLetter: string): boolean => {
  if (!ROMAN.test(mark)) return false;
  if (mark.length > 1) return true;
  return mark.charCodeAt(0) !== lastLetter.charCodeAt(0) + 1;
};

const clampLevel = (level: number): LawLineLevel =>
  level <= 0 ? 0 : level === 1 ? 1 : level === 2 ? 2 : 3;

export const parseLaw = (body: string): LawLine[] => {
  const lines: LawLine[] = [];
  let lastLetter = "`";
  let lastLevel: LawLineLevel = 0;
  // Markdown lists carry their depth as leading spaces; the other style does not.
  const usesIndent = /^ {2,}\S/m.test(body) || /^\s*-\s/m.test(body);

  for (const raw of body.split("\n")) {
    if (!raw.trim()) continue;
    const spaces = raw.length - raw.trimStart().length;
    let text = raw.trim();
    let level: LawLineLevel | undefined;
    let marker: string | undefined;

    const numbered = /^(\d+)\.\s+/.exec(text);
    if (numbered) {
      text = text.slice(numbered[0].length);
      marker = `(${numbered[1]})`;
      level = 0;
      // Reason: "3. - (a) No law shall…" opens a list on the line of its number.
      text = text.replace(/^-\s+/, "");
      lastLetter = LETTER.exec(text)?.[1]?.slice(0, 1) ?? "`";
    }
    const bullet = marker ? null : /^-\s+/.exec(text);
    let bulleted = false;
    if (bullet) {
      text = text.slice(bullet[0].length);
      bulleted = true;
    }
    const lettered = marker ? null : /^([a-z])\.\s+/.exec(text);
    if (lettered) {
      text = text.slice(lettered[0].length);
      marker = `(${lettered[1]})`;
      level = 1;
      lastLetter = lettered[1] ?? lastLetter;
    }

    const digit = marker ? null : DIGIT.exec(text);
    const letter = marker ? null : LETTER.exec(text);
    const capital = marker ? null : CAPITAL.exec(text);
    if (digit) {
      marker = `(${digit[1]})`;
      text = text.slice(digit[0].length);
      level = 0;
      lastLetter = "`";
    } else if (letter?.[1]) {
      const mark = letter[1];
      const roman = isRoman(mark, lastLetter);
      marker = `(${mark})`;
      text = text.slice(letter[0].length);
      level = roman ? 2 : 1;
      if (!roman) lastLetter = mark.slice(0, 1);
    } else if (capital) {
      marker = `(${capital[1]})`;
      text = text.slice(capital[0].length);
      level = 3;
    } else if (bulleted && /^(or|and)$/.test(text)) {
      level = lastLevel;
    } else if (bulleted) {
      // Reason: these items lost their letters in the source; we do not invent them.
      marker = "•";
      level = clampLevel(spaces >= 6 ? 2 : spaces >= 3 || lines.length ? 1 : 0);
    }

    if (level === undefined) {
      level = usesIndent
        ? clampLevel(spaces >= 6 ? 2 : spaces >= 3 && lastLevel > 0 ? 1 : 0)
        : 0;
    }
    lines.push({ level, ...(marker ? { marker } : {}), text });
    lastLevel = level;
  }
  return lines;
};
