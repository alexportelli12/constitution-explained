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
  new RegExp(`(^|[^\\p{L}\\p{N}])${word}`, "u");

const points = (entry: FindEntry, number: string, forms: RegExp[]): number => {
  const appears = (text: string) => forms.some((form) => form.test(fold(text)));
  if (fold(entry.title).startsWith(number)) return 100;
  if (appears(entry.title)) return 10;
  if (appears(entry.summary)) return 4;
  return appears(entry.text) ? 1 : 0;
};

/**
 * If some entries have every word, only those are shown. If none has, as with a
 * long question, the entries that fit best are.
 */
export const search = (
  entries: readonly FindEntry[],
  query: string,
): FindEntry[] => {
  const all = fold(query).match(/[\p{L}\p{N}]+/gu) ?? [];
  const meaningful = all.filter((word) => !SMALL_WORDS.has(word));
  const words = (meaningful.length ? meaningful : all).map((word) => ({
    number: `article ${word}:`,
    forms: [stem(word), ...(ALSO[word] ?? [])].map(starts),
  }));

  const scored = entries.map((entry) => {
    const each = words.map((word) => points(entry, word.number, word.forms));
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
  return (complete.length ? complete : scored)
    .filter(({ found }) => found > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, complete.length ? 30 : 8)
    .map(({ entry }) => entry);
};
