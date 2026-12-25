/** Turns "article 47" into a link, and leaves other Acts' articles alone. */

export const escapeHtml = (text: string): string =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

export type ArticlePath = (id: string) => string | undefined;

const REFERENCE =
  /(\barticles?\s+)((?:\d+[A-Za-z]{0,2}(?:\(\w+\))*(?:\s*\([^)]*\)|\s*[–-]\s*|,\s*|\s+(?:to|and|or)\s+)?)+)/gi;

/** "article 2 of that Act" is about another law. */
const OTHER_LAW =
  /^\s*(?:\([^)]*\)\s*)*of\s+(?:that|the\s+(?!Constitution)[A-Z])/;

export const linkArticles = (html: string, path: ArticlePath): string =>
  html.replace(
    REFERENCE,
    (whole: string, lead: string, numbers: string, offset: number) => {
      const rest = html.slice(offset + whole.length);
      if (OTHER_LAW.test(rest)) return whole;
      return (
        lead +
        numbers.replace(
          /(^|[\s,–-])(\d+[A-Za-z]{0,2})/g,
          (match: string, before: string, id: string) => {
            const href = path(id.toUpperCase());
            return href ? `${before}<a href="${href}">${id}</a>` : match;
          },
        )
      );
    },
  );
