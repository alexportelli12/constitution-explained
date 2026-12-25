import data from "../generated/content.json";
import type { Article, SiteContent, Voice } from "../models/index.ts";
import { CHAPTERS } from "./chapters.ts";
import { LEVELS } from "./levels.ts";

// Reason: the file is written by scripts/build-content.ts from this same type.
export const CONTENT = data as unknown as SiteContent;

/** Articles that are still in force, in the order of the Constitution. */
export const ARTICLES: readonly Article[] = CONTENT.articles.filter(
  (a) => !a.repealed,
);

export const findArticle = (id: string): Article | undefined =>
  ARTICLES.find((a) => a.id === id);

export const articlesOf = (chapter: string): Article[] =>
  CONTENT.articles.filter((a) => a.chapter === chapter);

/** The years an era covers, from its first and last date. */
export const eraYears = (era: number): string => {
  const years = CONTENT.timeline
    .filter((entry) => entry.era === era)
    .map((entry) => entry.year);
  return years.length === 1 ? `${years[0]}` : `${years[0]} to ${years.at(-1)}`;
};

/** "24 December 2026": when this copy was last compared with the official one. */
export const CHECKED_ON = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "long",
  timeZone: "UTC",
}).format(new Date(CONTENT.check.checkedOn));

/**
 * The recording of one text, or of the same text at every level. If one level
 * is missing there are none, or the button would read another level's words.
 */
export const voicesOf = (name: string): Voice[] => {
  const one = CONTENT.voices[name];
  if (one) return [one];
  const voices = LEVELS.flatMap(({ id }) => {
    const voice = CONTENT.voices[`${name}-${id}`];
    return voice ? [{ ...voice, level: id }] : [];
  });
  return voices.length === LEVELS.length ? voices : [];
};

export const findChapter = (id: string) => CHAPTERS.find((c) => c.id === id);

export const neighbours = <T>(list: readonly T[], index: number) => ({
  previous: index > 0 ? list[index - 1] : undefined,
  next: list[index + 1],
});
