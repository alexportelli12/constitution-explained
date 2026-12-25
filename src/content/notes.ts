import type { LevelId } from "../models/index.ts";

export interface ChapterNote {
  text: string;
  /** The article that settles it. */
  article: string;
  /** Only needed next to one of the explanations; otherwise next to all. */
  level?: LevelId;
}

/** Places where an explanation says something the official text does not. */
export const CHAPTER_NOTES: Readonly<Record<string, ChapterNote>> = {
  "1": {
    level: "15-year-old",
    text: "Nobody can be made to take religion classes. You, or your parent if you are under 16, can say no.",
    article: "40",
  },
  "5": {
    text: "The explanation says that a President can be chosen a second time. So does our copy of the article, but the official text does not.",
    article: "48",
  },
  "10": {
    level: "15-year-old",
    text: "The commission does not make these decisions alone. The Prime Minister makes them, on the recommendation of the commission.",
    article: "110",
  },
};
