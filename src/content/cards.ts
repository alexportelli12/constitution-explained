import { CHAPTERS } from "./chapters.ts";
import { ERAS } from "./eras.ts";
import { LEVELS } from "./levels.ts";
import { HOME_PICTURE, OVERVIEW_PICTURE } from "./site.ts";

/** The picture that appears when somebody shares a page. */
export interface Card {
  /** File name in /social/, without the extension. */
  name: string;
  /** A picture in /art/ that also has a "-wide" version. */
  picture: string;
  /** What the picture shows, for people who cannot see it. */
  alt: string;
  title: string;
  /** A short line above the title. */
  over?: string;
}

const PICTURES: ReadonlyMap<string, string> = new Map([
  ["home", HOME_PICTURE],
  ["overview", OVERVIEW_PICTURE],
  ...CHAPTERS.map((c) => [`chapter-${c.id}`, c.picture] as const),
  ...ERAS.map((era) => [era.slug, era.picture] as const),
]);

const card = (
  name: string,
  picture: string,
  title: string,
  over?: string,
): Card => {
  const alt = PICTURES.get(picture);
  if (!alt) throw new Error(`The card "${name}" has no picture "${picture}".`);
  return { name, picture, alt, title, over };
};

/** The cards of all pages, apart from the articles. */
export const CARDS: readonly Card[] = [
  card("home", "home", "The Constitution of Malta, in plain language"),
  card("overview", "overview", "What is the Constitution?"),
  card("chapters", "chapter-1", "The twelve chapters"),
  card("questions", "chapter-4", "Questions people ask"),
  card("history", "how-we-became-a-republic", "How Malta got its Constitution"),
  card("words", "chapter-2", "Legal words in plain English", "Glossary"),
  card("find", "chapter-10", "Find any article"),
  card("schedules", "chapter-5", "Oaths and lists"),
  card("about", "the-fight-for-independence", "About this site"),
  ...LEVELS.map(({ audience }) =>
    card(
      `for-${audience}`,
      "chapter-2",
      `The Constitution for ${audience}`,
      "All chapters, to read or print",
    ),
  ),
  ...CHAPTERS.map(({ id, title }) =>
    card(`chapter-${id}`, `chapter-${id}`, title, `Chapter ${id}`),
  ),
];

export const cardOf = (name: string): Card => {
  const found = CARDS.find((c) => c.name === name);
  if (!found) throw new Error(`There is no social card "${name}".`);
  return found;
};
