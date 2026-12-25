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

const lawLine = ({ level, marker, text }: LawLine): string => {
  const lead = marker === "•" ? "-" : marker ? `- ${marker}` : "";
  return level === 0 && !lead
    ? text
    : `${"  ".repeat(level)}${lead ? `${lead} ` : "- "}${text}`;
};

const lawText = (article: Article): string =>
  article.lines.map(lawLine).join("\n\n");

const statusNote = (article: Article): string | false =>
  article.status !== "same" &&
  `> The legal text below does not match the official text. ${article.note ?? ""}`;

export const articleMarkdown = (article: Article, chapter: Chapter): string =>
  join(
    `# Article ${article.id}: ${article.heading}`,
    `Constitution of Malta, chapter ${chapter.id}: ${chapter.title}`,
    `Page: ${url(`/articles/${article.id}/`)}`,
    "## In plain words",
    article.plain,
    "## Word for word",
    statusNote(article),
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
        statusNote(a),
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

export const llmsTxt = (content: SiteContent): string => {
  const inForce = content.articles.filter((a) => !a.repealed);
  const differing = inForce.filter((a) => a.status !== "same").map((a) => a.id);
  return join(
    `# ${SITE.name}`,
    `> Every article of the Constitution of Malta in English, word for word and in plain words, with explanations for ages 5, 10 and 15 and for adults. An independent educational project: not legal advice, and not a government website.`,
    `The official text is at ${SITE.official}. On ${content.check.checkedOn} the copy here was compared with it. The copy does not match in articles ${differing.join(", ")}: for these, quote the official text and not this site. Their plain-words summaries follow the official text. Article 5A (Valletta is the capital city), added in 2025, is missing here.`,
    `Everything in one file: ${url("/llms-full.txt")}`,
    "## Guides",
    [
      `- [Overview](${url("/overview.md")}): what the Constitution is and what it covers`,
      `- [Questions](${url("/questions.md")}): ${content.questions.length} everyday questions answered from the articles`,
      `- [Words](${url("/words.md")}): ${content.words.length} legal words in plain English`,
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
