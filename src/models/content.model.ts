/** The four reading levels. The values are the ones old links use. */
export type LevelId = "5-year-old" | "10-year-old" | "15-year-old" | "citizen";

export interface Level {
  id: LevelId;
  /** Name on the switch. */
  label: string;
  /** Used mid-sentence: "explained for …". */
  audience: string;
  /** Path of the page with the whole Constitution at this level. */
  path: string;
}

export interface Chapter {
  id: string;
  /** Path segment, the same as on the old site. */
  numeral: string;
  title: string;
  /** One sentence for lists and descriptions. */
  summary: string;
  /** What the picture shows, for people who cannot see it. */
  picture: string;
}

export type LawLineLevel = 0 | 1 | 2 | 3;

export interface LawLine {
  level: LawLineLevel;
  /** "(1)", "(a)", or nothing. */
  marker?: string;
  text: string;
}

export interface Article {
  id: string;
  chapter: string;
  heading: string;
  /** Part or sub-heading of the chapter it falls under. */
  part?: string;
  repealed: boolean;
  lines: LawLine[];
  html: string;
  plain: string;
  words: string[];
  /** Articles whose text refers to this one. */
  mentionedIn: string[];
}

export interface Schedule {
  slug: string;
  /** "First Schedule" */
  title: string;
  /** The articles that use it. */
  about: string;
  plain: string;
  lines: LawLine[];
  html: string;
}

export interface Era {
  slug: string;
  title: string;
  picture: string;
  summary: string;
  html: Record<LevelId, string>;
}

export interface Question {
  slug: string;
  topic: string;
  question: string;
  answer: string;
  articles: string[];
}

export interface Word {
  slug: string;
  word: string;
  meaning: string;
  articles: string[];
}

export interface TimelineEntry {
  year: string;
  era: number;
  text: string;
}

/** Somebody can listen to a text: the recording, and its length. */
export interface Voice {
  level?: LevelId;
  src: string;
  seconds: number;
}

export interface OfficialCheck {
  checkedOn: string;
  source: string;
  amendedUpTo: string;
}

/** Everything `scripts/build-content.ts` reads out of `content/`. */
export interface SiteContent {
  articles: Article[];
  schedules: Schedule[];
  explain: Record<string, Record<LevelId, string>>;
  overview: Record<LevelId, string>;
  eras: Era[];
  questions: Question[];
  words: Word[];
  timeline: TimelineEntry[];
  check: OfficialCheck;
  /** By the name of the text, such as "chapter-4-citizen" or "article-41". */
  voices: Record<string, Voice>;
}
