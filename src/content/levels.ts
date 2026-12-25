import type { Level, LevelId } from "../models/index.ts";

export const LEVELS: readonly Level[] = [
  {
    id: "5-year-old",
    label: "Age 5",
    audience: "5-year-olds",
    path: "/for/5-year-olds/",
  },
  {
    id: "10-year-old",
    label: "Age 10",
    audience: "10-year-olds",
    path: "/for/10-year-olds/",
  },
  {
    id: "15-year-old",
    label: "Age 15",
    audience: "15-year-olds",
    path: "/for/15-year-olds/",
  },
  { id: "citizen", label: "Adult", audience: "adults", path: "/for/adults/" },
];

export const DEFAULT_LEVEL: LevelId = "citizen";

/**
 * Freedom of expression in the words of each level: lines from the texts of
 * chapter 4 in content/explain/ (tests/content.test.ts checks that they are).
 */
export const VOICES: Readonly<Record<LevelId, string>> = {
  "5-year-old": "You can say what you think and share your ideas",
  "10-year-old": "Right to speak freely and believe in your religion",
  "15-year-old":
    "Freedom of expression — you can speak, write, and share ideas",
  citizen:
    "you may hold opinions and share ideas and information without interference",
};
