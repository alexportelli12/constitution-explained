import data from "../generated/content.json";
import type { Article, SiteContent } from "../models/index.ts";
import { CHAPTERS } from "./chapters.ts";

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

/** "Articles 32 to 47", for lists and headings. */
export const articleRange = (chapter: string): string => {
  const ids = articlesOf(chapter).map((a) => a.id);
  return ids.length === 1
    ? `Article ${ids[0]}`
    : `Articles ${ids[0]} to ${ids.at(-1)}`;
};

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

export const findChapter = (id: string) => CHAPTERS.find((c) => c.id === id);

export const neighbours = <T>(list: readonly T[], index: number) => ({
  previous: index > 0 ? list[index - 1] : undefined,
  next: list[index + 1],
});
