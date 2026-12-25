/** The built site, read the way a visitor's browser or a crawler gets it. */
import fs from "node:fs";
import path from "node:path";

export const root = path.resolve(import.meta.dirname, "..");
export const dist = path.join(root, "dist");
export const ORIGIN = "https://constitutionofmalta.com";

if (!fs.existsSync(path.join(dist, "sitemap.xml"))) {
  throw new Error("These tests read dist/. Run `npm run build` first.");
}

export const read = (file: string): string =>
  fs.readFileSync(path.join(root, file), "utf8");

export const files: string[] = fs
  .readdirSync(dist, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile())
  .map(
    (entry) =>
      `/${path.relative(dist, path.join(entry.parentPath, entry.name))}`,
  );

/** Every page by its path, without the 404 page. */
export const pages = new Map(
  files
    .filter((file) => file.endsWith("/index.html"))
    .map((file) => [
      file.replace(/index\.html$/, ""),
      fs.readFileSync(path.join(dist, file), "utf8"),
    ]),
);

export const page = (url: string): string => {
  const html = pages.get(url);
  if (html === undefined) throw new Error(`There is no page at ${url}`);
  return html;
};

const ENTITIES: Record<string, string> = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#39;": "'",
};

export const decode = (text: string): string =>
  text.replace(
    /&(?:amp|lt|gt|quot|#39);/g,
    (entity) => ENTITIES[entity] ?? entity,
  );

export const textOf = (html: string): string =>
  decode(
    html
      .replace(/<(script|style)\b[\s\S]*?<\/\1>/g, " ")
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(/<[^>]*>/g, " "),
  ).replace(/\s+/g, " ");

/** Letters and digits only: numbering style and Markdown marks fall away. */
export const characters = (text: string): string =>
  text.replace(/[^\p{L}\p{N}]/gu, "");

export const attributes = (html: string, name: string): string[] =>
  [...html.matchAll(new RegExp(`\\s${name}="([^"]*)"`, "g"))].map((m) =>
    decode(m[1] ?? ""),
  );

/** What is between the opening tag that matches and the closing tag it belongs to. */
export const element = (html: string, opening: RegExp): string => {
  const start = opening.exec(html);
  const tag = /^<(\w+)/.exec(start?.[0] ?? "")?.[1];
  if (!start || !tag) throw new Error(`Nothing matches ${opening}`);
  const from = start.index + start[0].length;
  let depth = 1;
  for (const match of html
    .slice(from)
    .matchAll(new RegExp(`<(/?)${tag}\\b`, "g"))) {
    depth += match[1] ? -1 : 1;
    if (depth === 0) return html.slice(from, from + match.index);
  }
  throw new Error(`<${tag}> is never closed`);
};
