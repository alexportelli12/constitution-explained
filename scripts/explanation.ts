/**
 * Turns the Markdown of an explanation into the HTML every page shows.
 *
 * Writers use plain Markdown, and its shape decides how it looks:
 *
 * - the first paragraph is the opening, set larger;
 * - each heading starts a part, with a small drawing that fits its words;
 * - `- **Term**: meaning` lists become a table of terms;
 * - `- **1964**: …` lists become a line of dates;
 * - `1.` lists become numbered steps;
 * - long lists of short items stand in two columns;
 * - `> …` becomes a highlighted box.
 */
import { Marked, type Token, type Tokens } from "marked";
import { drawingFor } from "./spots.ts";

const isYear = /^(?:Since )?(?:1[5-9]|20)\d\d\b/;
const TERM = /^\s*\*\*[^*]+\*\*\s*:/;

const listClass = ({ ordered, items }: Tokens.List): string => {
  if (ordered) return "steps";
  if (items.length > 1 && items.every(({ text }) => TERM.test(text))) {
    return items.every(({ text }) => isYear.test(text.replace("**", "")))
      ? "terms dates"
      : "terms";
  }
  const short = items.every(
    ({ text, tokens }) =>
      text.length < 75 && !tokens.some(({ type }) => type === "list"),
  );
  return short && items.length > 3 ? "points points-short" : "points";
};

const makeMarked = (shift: number) =>
  new Marked({
    renderer: {
      heading({ tokens, depth }) {
        const tag = `h${Math.min(6, depth + shift)}`;
        return `<${tag}>${this.parser.parseInline(tokens)}</${tag}>`;
      },
      list(token) {
        const tag = token.ordered ? "ol" : "ul";
        const kind = listClass(token);
        const items = token.items.map((item) => {
          const inner = this.parser.parse(item.tokens);
          // Reason: a table of terms has no need of the colon, but it is still
          // there to be read aloud and copied.
          return `<li>${
            kind.startsWith("terms")
              ? inner.replace(
                  /^<strong>(.*?)<\/strong>\s*:\s*([\s\S]*)$/,
                  '<strong>$1<span class="sr-only">:</span></strong> <span>$2</span>',
                )
              : inner
          }</li>`;
        });
        return `<${tag} class="${kind}">${items.join("")}</${tag}>`;
      },
    },
  });

/** "(article 33)" is there for those who look for it, so it speaks softly. */
const softenReferences = (html: string): string =>
  html.replace(/ \((articles? [^()]*)\)/g, ' <span class="cite">($1)</span>');

export const explanation = (
  markdown: string,
  shift: number,
  chapter?: string,
): string => {
  const marked = makeMarked(shift);
  // The page has its own heading, so the first one in the file is left out.
  const body = markdown.replace(/^#\s+.*\n/, "").replace(/^---$/gm, "");
  const tokens = marked.lexer(body);
  const depths = tokens.flatMap((t) => (t.type === "heading" ? [t.depth] : []));
  const top = Math.min(...depths);

  const opening: Token[] = [];
  const parts: Token[][] = [];
  for (const token of tokens) {
    if (token.type === "heading" && token.depth === top) parts.push([]);
    (parts.at(-1) ?? opening).push(token);
  }
  const used = new Set<string>();
  const html = parts.map((part) => {
    const heading = part[0]?.type === "heading" ? String(part[0].text) : "";
    const drawing = drawingFor(heading, chapter, used);
    const special = /matters|note$|facts/i.test(heading) ? " part-special" : "";
    return `<section class="part${special}">${
      drawing
        ? `<img class="spot" src="/art/spot-${drawing}.svg" alt="" width="96" height="96" loading="lazy" decoding="async">`
        : ""
    }${marked.parser(part)}</section>`;
  });
  const [first, ...rest] = opening.filter(({ type }) => type !== "space");
  const lead = first
    ? `<div class="opening">${marked.parser([first])}</div>${marked.parser(rest)}`
    : "";
  return softenReferences(lead + html.join(""));
};
