/** Markdown copies of the pages, for people and programs that prefer text. */
import fs from "node:fs";
import path from "node:path";
import { CHAPTERS } from "../src/content/chapters.ts";
import { ERAS } from "../src/content/eras.ts";
import { LEVELS } from "../src/content/levels.ts";
import { SITE } from "../src/content/site.ts";
import type {
  Article,
  Chapter,
  LawLine,
  SiteContent,
} from "../src/models/index.ts";

const sources = path.resolve(import.meta.dirname, "../content");
const url = (page: string) => `${SITE.origin}${page}`;
const join = (...parts: (string | undefined | false)[]) =>
  `${parts.filter(Boolean).join("\n\n")}\n`;

const NOTICE = `This is an independent educational copy, not legal advice and not a government publication. Official text: ${SITE.official}`;

/** Explanations keep their own headings, moved below the headings around them. */
const explanation = (file: string, shift: number): string =>
  fs
    .readFileSync(path.join(sources, file), "utf8")
    .replace(/^#\s+.*\n/, "")
    .replace(/^(#+)(?=\s)/gm, (marks) =>
      "#".repeat(Math.min(6, marks.length + shift)),
    )
    .trim();

const lawLine = ({ level, marker, text }: LawLine): string =>
  `${level || marker ? `${"  ".repeat(level)}- ` : ""}${marker ? `${marker} ` : ""}${text}`;

const lawText = ({ lines }: { lines: LawLine[] }): string =>
  lines.map(lawLine).join("\n\n");

export const articleMarkdown = (article: Article, chapter: Chapter): string =>
  join(
    `# Article ${article.id}: ${article.heading}`,
    `Constitution of Malta, chapter ${chapter.id}: ${chapter.title}`,
    `Page: ${url(`/articles/${article.id}/`)}`,
    "## In plain words",
    article.plain,
    "## Word for word",
    lawText(article),
    "---",
    NOTICE,
  );

export const chapterMarkdown = (
  chapter: Chapter,
  content: SiteContent,
): string =>
  join(
    `# Chapter ${chapter.id}: ${chapter.title}`,
    chapter.summary,
    `Page: ${url(`/chapters/${chapter.id}/`)}`,
    ...LEVELS.flatMap((level) => [
      `## Explained for ${level.audience}`,
      explanation(`explain/${level.id}/${chapter.id}.md`, 1),
    ]),
    "## Articles",
    ...content.articles
      .filter((a) => a.chapter === chapter.id)
      .flatMap((a) => [
        `### Article ${a.id}: ${a.heading}`,
        !a.repealed && `In plain words: ${a.plain}`,
        lawText(a),
      ]),
    "---",
    NOTICE,
  );

export const overviewMarkdown = (): string =>
  join(
    "# What is the Constitution of Malta?",
    `Page: ${url("/overview/")}`,
    ...LEVELS.flatMap((level) => [
      `## Explained for ${level.audience}`,
      explanation(`overview/${level.id}.md`, 1),
    ]),
    "---",
    NOTICE,
  );

export const historyMarkdown = (content: SiteContent): string =>
  join(
    "# How Malta got its Constitution",
    `Page: ${url("/history/")}`,
    "## Dates to remember",
    content.timeline.map((e) => `- ${e.year}: ${e.text}`).join("\n"),
    ERAS.map(
      (era) =>
        `- [${era.title}](${url(`/history/#${era.slug}`)}): ${era.summary}`,
    ).join("\n"),
    ...LEVELS.flatMap((level) => [
      `## Explained for ${level.audience}`,
      explanation(`history/${level.id}.md`, 1),
    ]),
    "---",
    NOTICE,
  );

const articleLinks = (ids: readonly string[]): string =>
  `See ${ids.map((id) => `[article ${id}](${url(`/articles/${id}/`)})`).join(", ")}.`;

export const questionsMarkdown = (content: SiteContent): string =>
  join(
    "# Your rights in Malta: everyday questions answered",
    `Page: ${url("/questions/")}`,
    ...content.questions.flatMap((q) => [
      `## ${q.question}`,
      q.answer,
      articleLinks(q.articles),
    ]),
    "---",
    NOTICE,
  );

export const wordsMarkdown = (content: SiteContent): string =>
  join(
    "# Words in the Constitution of Malta",
    `Page: ${url("/words/")}`,
    ...content.words.flatMap((w) => [
      `## ${w.word}`,
      w.meaning,
      articleLinks(w.articles),
    ]),
    "---",
    NOTICE,
  );

export const schedulesMarkdown = (content: SiteContent): string =>
  join(
    "# The schedules of the Constitution of Malta",
    `Page: ${url("/schedules/")}`,
    ...content.schedules.flatMap((s) => [
      `## ${s.title} (${s.about})`,
      `In plain words: ${s.plain}`,
      lawText(s),
    ]),
    "---",
    NOTICE,
  );

export const llmsTxt = (content: SiteContent): string => {
  const inForce = content.articles.filter((a) => !a.repealed);
  return join(
    `# ${SITE.name}`,
    `> Every article of the Constitution of Malta in English, word for word and in plain words, with explanations for ages 5, 10 and 15 and for adults. An independent educational project: not legal advice, and not a government website.`,
    `The legal text was copied from the official text at ${SITE.official} on ${content.check.checkedOn}, which then included ${content.check.amendedUpTo}. If the two ever differ, the official text is right.`,
    `Everything in one file: ${url("/llms-full.txt")}`,
    "## Guides",
    [
      `- [Overview](${url("/overview.md")}): what the Constitution is and what it covers`,
      `- [Questions](${url("/questions.md")}): ${content.questions.length} everyday questions answered from the articles`,
      `- [Words](${url("/words.md")}): ${content.words.length} legal words in plain English`,
      `- [Schedules](${url("/schedules.md")}): the oaths of office, the list of Commonwealth countries and a list of old codes`,
      `- [History](${url("/history.md")}): from British rule to independence in 1964, the republic in 1974 and later changes`,
    ].join("\n"),
    "## Chapters",
    CHAPTERS.map(
      (c) =>
        `- [Chapter ${c.id}: ${c.title}](${url(`/chapters/${c.id}.md`)}): ${c.summary}`,
    ).join("\n"),
    "## Articles",
    inForce
      .map(
        (a) =>
          `- [Article ${a.id}: ${a.heading}](${url(`/articles/${a.id}.md`)})`,
      )
      .join("\n"),
  );
};
