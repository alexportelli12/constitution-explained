# Constitution of Malta, explained

[constitutionofmalta.com](https://constitutionofmalta.com) lets anyone read the Constitution of Malta word for word, next to what it means in plain words. Every chapter is explained four times: for ages 5, 10 and 15, and for adults.

It is an independent educational project. It is not legal advice and not a government website. The official text is on [legislation.mt](https://legislation.mt/eli/const/eng).

## What is on the site

| Page                                 | What it is for                                                                                                                       |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| `/overview/`                         | What the Constitution is, in a few minutes                                                                                           |
| `/chapters/` and `/chapters/4/`      | Each chapter at four reading levels, with every article in a sentence or two                                                         |
| `/articles/41/`                      | One article: plain words, the legal text, words to know, where else it is mentioned, and how our copy compares with the official one |
| `/questions/`                        | Everyday questions, answered from the articles                                                                                       |
| `/words/`                            | Glossary: legal words in plain English                                                                                               |
| `/history/`                          | How Malta got its Constitution, in five periods                                                                                      |
| `/for/5-year-olds/` and three others | All twelve chapters at one level, on one page to print or use in class                                                               |
| `/find/`                             | Search, and a list of every article                                                                                                  |
| `/about/`                            | Where the text comes from and what does not match the official version                                                               |

Each chapter, article and guide also has a Markdown copy (`/articles/41.md`), and `/llms.txt` lists them for language models.

## Start

You need Node.js 24 (or 22.18 and later).

```bash
npm install
npm start          # development server
npm run build      # everything into dist/
npm run preview    # serves dist/ on port 4430
npm run verify     # formatting, lint, types, build and tests: run before a pull request
```

## Where things are

```
content/     The texts. This is what most contributions change.
  legal/       The legal text, one file for each chapter. Never edited to read better.
  explain/     The chapter explanations, one folder for each reading level.
  overview/    The overview at four levels.        history/  The history at four levels.
  *.json       Plain-words summaries, questions, words, timeline, and the official-text check.
art/         The pictures, written as code. The build draws them into public/art/.
scripts/     Turns content/ and art/ into public/, src/generated/ and the files beside the pages.
src/         The site: routes, components, and the small library they share.
tests/       Checks on the built site.
```

`public/` and `src/generated/` are written by the build and are not in Git.

## Changing a text

1. Edit the file in `content/`.
2. If you changed a summary, check it against the article on legislation.mt.
3. Run `npm run verify`. It compares every letter of the legal text with what the pages show.

When the legal text is updated from the official one, also update `content/official-check.json`. An article without an entry there is shown as matching the official text on the date in that file.

## How it is built

[Qwik](https://qwik.dev) 2 with its router, [Vite](https://vite.dev) 8, [Tailwind CSS](https://tailwindcss.com) 4 and TypeScript. All pages are static HTML on Firebase Hosting; a push to `main` deploys them. [`context/PLANNING.md`](context/PLANNING.md) explains the decisions, the visual language and the versions that are held back. [`CLAUDE.md`](CLAUDE.md) has the code conventions.

The fonts are Schibsted Grotesk and Source Serif 4, both under the SIL Open Font License and served from this site.

## License

MIT
