export interface FindEntry {
  kind: string;
  title: string;
  path: string;
  summary: string;
  /** Extra text that can be searched but is not shown. */
  text: string;
}

const fold = (text: string): string =>
  text
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replaceAll("ħ", "h");

const SMALL_WORDS = new Set(
  "a an and are be by can do does for from how i if in is it me my of on or should the to we what when where who why will with you".split(
    " ",
  ),
);

/** "voting" and "votes" should both find "vote". */
const stem = (word: string): string =>
  word.length > 4 ? word.replace(/(ing|ed|es|s)$/, "") : word;

/** Everyday words for things the Constitution calls something else. */
const ALSO: Readonly<Record<string, readonly string[]>> = {
  boss: ["employ"],
  cop: ["police"],
  demonstration: ["assembl"],
  flat: ["home"],
  gay: ["sexual orientation"],
  house: ["home"],
  jail: ["prison", "detention"],
  job: ["work", "employ"],
  mp: ["members? of the house"],
  pm: ["prime minister"],
  prison: ["detention"],
  protest: ["assembl"],
  racism: ["race"],
  school: ["education"],
  speech: ["expression"],
  speak: ["expression"],
  town: ["local council"],
};

/** At the start of a word: "act" finds "acts" but not "fact". */
const starts = (word: string): RegExp =>
  new RegExp(`(^|[^\\p{L}\\p{N}])${word}`, "gu");

const isChapter = ({ kind }: FindEntry): boolean => kind === "Chapter";

const points = (entry: FindEntry, forms: RegExp[]): number => {
  const count = (text: string) =>
    forms.reduce((sum, form) => sum + (text.match(form)?.length ?? 0), 0);
  const often = count(fold(entry.text));
  const place = count(fold(entry.title))
    ? 10
    : count(fold(entry.summary))
      ? 4
      : Math.min(often, 1);
  // Reason: many chapters use a word like "court" somewhere. The one that is
  // about it uses it often.
  return isChapter(entry) ? place + Math.min(often, 20) / 10 : place;
};

/** Enough chapters to choose from, and still room for the answers below them. */
const MAX_CHAPTERS = 3;

/**
 * Chapters come first, because they explain things and are the place to start.
 * Questions, words and articles follow. Only a number goes straight to what it
 * names: "4" to chapter 4 and then article 4, and "article 4" to the article.
 *
 * If some entries have every word, only those are shown. If none has, somebody
 * has probably asked a whole question. Then the question here that comes closest
 * goes first, and one chapter.
 */
export const search = (
  entries: readonly FindEntry[],
  query: string,
): FindEntry[] => {
  const all = fold(query).match(/[\p{L}\p{N}]+/gu) ?? [];
  const [, kind = "chapter|article", number] =
    /^(?:(chapter|article) )?(\d+[a-z]*)$/.exec(all.join(" ")) ?? [];
  const exact = new RegExp(`^(${kind}) ${number}:`);
  const named = number
    ? entries.filter(({ title }) => exact.test(fold(title)))
    : [];

  const meaningful = all.filter((word) => !SMALL_WORDS.has(word));
  const words = (meaningful.length ? meaningful : all).map((word) =>
    [stem(word), ...(ALSO[word] ?? [])].map(starts),
  );
  const scored = entries.map((entry) => {
    const each = words.map((forms) => points(entry, forms));
    // Reason: an answer in everyday words helps more people than the article
    // it comes from, so it goes first when both fit about equally well.
    const everyday = entry.kind === "Question" ? 1.2 : 1;
    return {
      entry,
      found: each.filter((score) => score > 0).length,
      score: each.reduce((sum, score) => sum + score, 0) * everyday,
    };
  });
  const complete = scored.filter(({ found }) => found === words.length);
  const fitting = (complete.length ? complete : scored)
    .filter(({ found, entry }) => found > 0 && !named.includes(entry))
    .sort((a, b) => b.score - a.score)
    .map(({ entry }) => entry);
  const chapters = fitting.filter(isChapter);
  const others = fitting.filter((entry) => !isChapter(entry));
  if (complete.length) {
    return [...named, ...chapters.slice(0, MAX_CHAPTERS), ...others].slice(
      0,
      30,
    );
  }
  const closest = others.filter(({ kind }) => kind === "Question").slice(0, 1);
  return [
    ...named,
    ...closest,
    ...chapters.slice(0, 1),
    ...others.filter((entry) => !closest.includes(entry)).slice(0, 6),
  ];
};
