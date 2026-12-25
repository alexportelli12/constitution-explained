export const SITE = {
  origin: "https://constitutionofmalta.com",
  name: "Constitution of Malta, explained",
  shortName: "Constitution of Malta",
  tagline: "Every article, word for word and in plain language",
  official: "https://legislation.mt/eli/const/eng",
  repository: "https://github.com/alexportelli12/constitution-explained",
  /**
   * The day the words on the site last changed. Move it by hand when they do.
   * Reason: search engines use it to decide when to read the pages again, and
   * stop trusting a date that moves with every build.
   */
  updated: "2026-12-25",
  author: { name: "Alex Portelli", url: "https://alexportelli.com" },
} as const;

/** Main sections, in the order of the menu. */
export const SECTIONS = [
  { path: "/overview/", label: "Overview" },
  { path: "/chapters/", label: "Chapters" },
  { path: "/questions/", label: "Questions" },
  { path: "/history/", label: "History" },
  { path: "/words/", label: "Glossary" },
] as const;

export const HOME_PICTURE =
  "Valletta seen across the Grand Harbour, with its dome and spires in front of a low sun. A painted luzzu lies on green water between limestone bastions, and prickly pears grow in the foreground.";

export const OVERVIEW_PICTURE =
  "A large open book with a red ribbon on a limestone wall, with prickly pears on both sides and the sun behind it.";
