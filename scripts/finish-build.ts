/** Everything in `dist/` that is not a page: run after the pages are built. */
import fs from "node:fs";
import path from "node:path";
import { chapterLines } from "../src/content/by-level.ts";
import { CHAPTERS } from "../src/content/chapters.ts";
import { ERAS } from "../src/content/eras.ts";
import { LEVELS } from "../src/content/levels.ts";
import { SITE } from "../src/content/site.ts";
import type { FindEntry } from "../src/lib/find.ts";
import type { SiteContent } from "../src/models/index.ts";
import {
  articleMarkdown,
  chapterMarkdown,
  historyMarkdown,
  llmsTxt,
  overviewMarkdown,
  questionsMarkdown,
  schedulesMarkdown,
  wordsMarkdown,
} from "./markdown.ts";
import { cardPainter, unpackFont } from "./social.ts";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");
const write = (file: string, data: string | Uint8Array) => {
  const target = path.join(dist, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, data);
};
const content = JSON.parse(
  fs.readFileSync(path.join(root, "src/generated/content.json"), "utf8"),
) as SiteContent;
const articles = content.articles.filter((a) => !a.repealed);

// The page for wrong addresses.
fs.renameSync(
  path.join(dist, "not-found/index.html"),
  path.join(dist, "404.html"),
);
fs.rmdirSync(path.join(dist, "not-found"));

// Markdown copies.
for (const chapter of CHAPTERS) {
  write(`chapters/${chapter.id}.md`, chapterMarkdown(chapter, content));
  for (const article of articles.filter((a) => a.chapter === chapter.id)) {
    write(`articles/${article.id}.md`, articleMarkdown(article, chapter));
  }
}
const guides = {
  "overview.md": overviewMarkdown(),
  "history.md": historyMarkdown(content),
  "questions.md": questionsMarkdown(content),
  "words.md": wordsMarkdown(content),
  "schedules.md": schedulesMarkdown(content),
};
for (const [file, text] of Object.entries(guides)) write(file, text);
write("llms.txt", llmsTxt(content));
write(
  "llms-full.txt",
  [
    llmsTxt(content).split("\n## Guides")[0],
    guides["overview.md"],
    ...CHAPTERS.map((c) => chapterMarkdown(c, content)),
    guides["schedules.md"],
    guides["questions.md"],
    guides["words.md"],
    guides["history.md"],
  ].join("\n\n"),
);

// Search index.
const plainText = (html: string) =>
  html
    .replace(/<[^>]*>/g, " ")
    .replace(/&[#\w]+;/g, " ")
    .replace(/\s+/g, " ");
const entries: FindEntry[] = [
  ...CHAPTERS.map((c) => ({
    kind: "Chapter",
    title: `Chapter ${c.id}: ${c.title}`,
    path: `/chapters/${c.id}/`,
    summary: c.summary,
    text: LEVELS.map(({ id }) =>
      plainText(`${chapterLines(c)[id]} ${content.explain[c.id]?.[id] ?? ""}`),
    ).join(" "),
  })),
  ...articles.map((a) => ({
    kind: `Chapter ${a.chapter}`,
    title: `Article ${a.id}: ${a.heading}`,
    path: `/articles/${a.id}/`,
    summary: a.plain,
    text: a.lines.map((l) => l.text).join(" "),
  })),
  ...content.questions.map((q) => ({
    kind: "Question",
    title: q.question,
    path: `/questions/#${q.slug}`,
    summary: q.answer,
    text: q.topic,
  })),
  ...content.words.map((w) => ({
    kind: "Word",
    title: w.word,
    path: `/words/#${w.slug}`,
    summary: w.meaning,
    text: "",
  })),
  ...content.schedules.map((schedule) => ({
    kind: "Schedule",
    title: schedule.title,
    path: `/schedules/#${schedule.slug}`,
    summary: schedule.plain,
    text: schedule.lines.map((l) => l.text).join(" "),
  })),
];
write("find.json", JSON.stringify(entries));

// Sitemap, with the pictures that belong to each page.
const pages: { path: string; pictures?: string[] }[] = [
  { path: "/", pictures: ["home"] },
  { path: "/overview/", pictures: ["overview"] },
  { path: "/chapters/" },
  ...CHAPTERS.map((c) => ({
    path: `/chapters/${c.id}/`,
    pictures: [`chapter-${c.id}`],
  })),
  ...articles.map((a) => ({ path: `/articles/${a.id}/` })),
  { path: "/schedules/" },
  { path: "/questions/" },
  { path: "/words/" },
  { path: "/history/", pictures: content.eras.map((era) => era.slug) },
  ...LEVELS.map((level) => ({ path: level.path })),
  { path: "/find/" },
  { path: "/about/" },
];
write(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${pages
  .map(
    ({ path: page, pictures = [] }) =>
      `<url><loc>${SITE.origin}${page}</loc>${pictures
        .map(
          (name) =>
            `<image:image><image:loc>${SITE.origin}/art/${name}.svg</image:loc></image:image>`,
        )
        .join("")}</url>`,
  )
  .join("\n")}
</urlset>
`,
);
write(
  "robots.txt",
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE.origin}/sitemap.xml\n`,
);
write(
  "manifest.webmanifest",
  JSON.stringify({
    name: SITE.name,
    short_name: "Constitution",
    description: SITE.tagline,
    start_url: "/",
    display: "minimal-ui",
    background_color: "#ffffff",
    theme_color: "#102f47",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/icon-maskable.png",
        sizes: "540x540",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  }),
);

// Social cards.
const paint = cardPainter(
  await unpackFont(path.join(root, "node_modules/.cache/social-fonts")),
);
const drawing = (name: string) =>
  fs.readFileSync(path.join(dist, `art/${name}.svg`), "utf8");
const card = (name: string, picture: string, title: string, over?: string) =>
  write(`social/${name}.png`, paint.page(drawing(picture), title, over));
write(
  "social/home.png",
  paint.home(drawing("home"), "The Constitution of Malta, in plain language"),
);
card("overview", "overview", "What is the Constitution?");
card("questions", "chapter-4", "Questions people ask");
card("history", ERAS[3]?.slug ?? "", "How Malta got its Constitution");
card("chapters", "chapter-1", "The twelve chapters");
for (const c of CHAPTERS) {
  card(`chapter-${c.id}`, `chapter-${c.id}`, c.title, `Chapter ${c.id}`);
}
for (const a of articles) {
  card(`article-${a.id}`, `chapter-${a.chapter}`, a.heading, `Article ${a.id}`);
}
console.log(
  `finish: ${pages.length} pages in the sitemap, ${entries.length} search entries, ${articles.length + 17} social cards`,
);
