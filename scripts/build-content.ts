/**
 * Reads `content/` and writes `src/generated/content.json`, the one source the
 * pages, the Markdown copies, the search index and the tests all use.
 */
import fs from "node:fs";
import path from "node:path";
import { CHAPTERS } from "../src/content/chapters.ts";
import { ERAS } from "../src/content/eras.ts";
import { LEVELS } from "../src/content/levels.ts";
import { escapeHtml, linkArticles } from "../src/lib/links.ts";
import { parseLaw, splitArticles } from "../src/lib/law.ts";
import type {
  Article,
  LawLine,
  LevelId,
  OfficialCheck,
  Question,
  Schedule,
  SiteContent,
  TimelineEntry,
  Word,
} from "../src/models/index.ts";
import { slugify } from "../src/lib/slug.ts";
import { explanation as explain } from "./explanation.ts";
import { readings } from "./spoken.ts";
import { hashOf, readVoices } from "./voices.ts";

const root = path.resolve(import.meta.dirname, "..");
const read = (file: string) =>
  fs.readFileSync(path.join(root, "content", file), "utf8");
const readJson = <T>(file: string): T => JSON.parse(read(file)) as T;

const plainWords = readJson<Record<string, string>>("plain-words.json");
const sourceWords =
  readJson<(Omit<Word, "slug"> & { match: string[] })[]>("words.json");
const words = sourceWords.map((w) => ({ ...w, slug: slugify(w.word) }));

const rawArticles = CHAPTERS.flatMap((chapter) =>
  splitArticles(read(`legal/${chapter.id}.md`)).map((article) => ({
    ...article,
    chapter: chapter.id,
    repealed: /^(Repealed|Were renumbered) by Act/.test(article.body),
  })),
);
const known = new Map(rawArticles.map((a) => [a.id, a]));

const articlePath =
  (current?: string) =>
  (id: string): string | undefined => {
    const article = known.get(id);
    if (!article || id === current) return undefined;
    return article.repealed
      ? `/chapters/${article.chapter}/#article-${id}`
      : `/articles/${id}/`;
  };

const lawHtml = (lines: LawLine[], id: string): string =>
  lines
    .map(({ level, marker, text }) => {
      const body = linkArticles(escapeHtml(text), articlePath(id));
      const lead = marker ? `<span class="law-mark">${marker}</span> ` : "";
      return `<p class="law-${level}">${lead}${body}</p>`;
    })
    .join("");

const explanation = (...args: Parameters<typeof explain>): string =>
  linkArticles(explain(...args), articlePath());

const byLevel = (
  render: (level: LevelId) => string,
): Record<LevelId, string> => ({
  "5-year-old": render("5-year-old"),
  "10-year-old": render("10-year-old"),
  "15-year-old": render("15-year-old"),
  citizen: render("citizen"),
});

const articles = rawArticles.map(({ body, ...article }): Article => {
  const lines = parseLaw(body);
  const plain = plainWords[article.id];
  if (!plain && !article.repealed) {
    throw new Error(`Article ${article.id} has no plain-words summary.`);
  }
  return {
    ...article,
    lines,
    html: lawHtml(lines, article.id),
    plain: plain ?? body,
    words: words
      .filter((w) => w.match.some((m) => new RegExp(`\\b${m}\\b`).test(body)))
      .map((w) => w.slug),
    mentionedIn: [],
  };
});
for (const article of articles.filter((a) => !a.repealed)) {
  article.mentionedIn = articles
    .filter(
      (a) => !a.repealed && a.html.includes(`href="/articles/${article.id}/"`),
    )
    .map((a) => a.id);
}

const historySections = (level: LevelId): Map<string, string> => {
  const sections = read(`history/${level}.md`).split(/^## /m).slice(1);
  return new Map(
    sections.map((section) => {
      const [title = "", ...rest] = section.split("\n");
      return [slugify(title), explanation(rest.join("\n"), 0)];
    }),
  );
};
const history = new Map(LEVELS.map((l) => [l.id, historySections(l.id)]));

/** "### First Schedule - Article 47(7)" and the lines below it. */
const schedules = read("legal/schedules.md")
  .split(/^### /m)
  .slice(1)
  .map((section, i): Schedule => {
    const [heading = "", ...body] = section.split("\n");
    const [title = "", about = ""] = heading.split(" - ");
    const plain = plainWords[`schedule-${i + 1}`];
    if (!plain) throw new Error(`${title} has no plain-words summary.`);
    const lines = parseLaw(body.join("\n"));
    return {
      slug: slugify(title),
      title,
      about,
      plain,
      lines,
      html: lawHtml(lines, ""),
    };
  });

const content: SiteContent = {
  articles,
  schedules,
  explain: Object.fromEntries(
    CHAPTERS.map((chapter) => [
      chapter.id,
      byLevel((level) =>
        explanation(read(`explain/${level}/${chapter.id}.md`), 1, chapter.id),
      ),
    ]),
  ),
  overview: byLevel((level) => explanation(read(`overview/${level}.md`), 0)),
  eras: ERAS.map((era) => ({
    ...era,
    html: byLevel((level) => {
      const html = history.get(level)?.get(era.slug);
      if (!html) throw new Error(`No ${level} text for the era "${era.slug}".`);
      return html;
    }),
  })),
  questions: readJson<Question[]>("questions.json"),
  words: words.map(({ slug, word, meaning, articles: where }) => ({
    slug,
    word,
    meaning,
    articles: where,
  })),
  timeline: readJson<TimelineEntry[]>("timeline.json"),
  check: readJson<OfficialCheck>("official-check.json"),
  voices: {},
};

// A recording is only offered while it says what the page says.
const recorded = readVoices();
const silent: string[] = [];
for (const { id, text } of readings(content)) {
  const voice = recorded[id];
  if (voice?.hash === hashOf(text)) {
    content.voices[id] = {
      src: `/voice/${id}.mp3?v=${voice.hash}`,
      seconds: voice.seconds,
    };
  } else silent.push(id);
}
if (silent.length) {
  console.warn(
    `content: ${silent.length} new or changed texts cannot be heard until you run "npm run voice": ${silent.join(", ")}`,
  );
}

const out = path.join(root, "src/generated");
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, "content.json"), JSON.stringify(content));
console.log(
  `content: ${articles.length} articles, ${content.questions.length} questions, ${content.words.length} words`,
);
