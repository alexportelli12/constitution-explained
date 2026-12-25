# PLANNING.md — how the site is designed and built

## Goal

Everyone in Malta can read their Constitution and understand it, whatever their age. The legal text is always there in full. The explanations never replace it.

## The idea

The site is a reader, not a poster. It behaves like a good reference work: the contents stay beside the text, search is one key away, and the law and what it means stand side by side. The pictures bring the colour and the interface stays out of their way.

## Pages

| Route               | Content comes from                                                          |
| ------------------- | --------------------------------------------------------------------------- |
| `/`                 | A bit of everything                                                         |
| `/overview/`        | `content/overview/`                                                         |
| `/chapters/`        | `src/content/chapters.ts`                                                   |
| `/chapters/[id]/`   | `content/explain/` and `content/plain-words.json`                           |
| `/articles/[n]/`    | `content/legal/`, `content/plain-words.json`, `content/official-check.json` |
| `/questions/`       | `content/questions.json`                                                    |
| `/words/`           | `content/words.json`                                                        |
| `/history/`         | `content/history/`, `content/timeline.json`                                 |
| `/for/[level]/`     | `content/explain/`                                                          |
| `/find/`, `/about/` | The pages themselves                                                        |

Addresses of the old site still work, including `?level=5-year-old`, `10-year-old`, `15-year-old` and `citizen`. Repealed articles (25 to 28, 30 and 31) have one line each, so they stay on the page of chapter 3 and their addresses redirect there.

## How a build works

1. `scripts/build-content.ts` reads `content/` and writes `src/generated/content.json`. `src/lib/law.ts` turns three numbering styles in the legal files into one list of lines, without adding or dropping a character.
2. `scripts/build-assets.ts` draws `art/` into `public/art/` and copies the fonts.
3. Vite builds the client, and Qwik writes each page as HTML.
4. `scripts/finish-build.ts` adds what is not a page: Markdown copies, `llms.txt`, the search list, the sitemap, `robots.txt`, the web manifest, the social cards and `404.html`.

## Decisions

- **Links load pages.** There is no client-side router at work. Pages are small, the browser prerenders the next one when a link is about to be used (speculation rules), and the change fades (view transitions).
- **The page works before any script.** The level switch is four radio buttons and CSS. Scripts add memory, reading aloud, search and the theme button. The menus are `popover` elements and the search window is a `<dialog>`, so the browser handles focus and Escape. Their code loads after the page, and only the part that the page's buttons need.
- **Three inline scripts run while the page loads**, so that nothing flashes: theme, reading level, and the place of the current article in the contents (`src/lib/inline.ts`).
- **Reading fonts are `font-display: optional`.** On a slow first visit the text keeps the fallback font, which is adjusted to the same width, and nothing moves or repaints.
- **The styles are inside each page** (`inlineStylesUpToBytes` in `vite.config.ts`, about 7 kB compressed). With a separate file the parser stops at the first inline script until the styles arrive, and browsers then sometimes painted the header alone, a frame before the text. A test fails if the styles outgrow the limit.
- **Each article says how it compares with the official text.** The repository's copy differs from the official one in 30 articles. Changing the legal text is the owner's decision, so the site shows the copy in full and says what is different. The plain-words summaries follow the official text.
- **Explanations that say something wrong have a note beside them** (`src/content/notes.ts`), because the texts themselves are the owner's.
- **Nothing is tracked.** Reading level and theme stay in the browser's own storage.

### Versions held back

| Package                        | Used   | Newest | Why                                                                                                                      |
| ------------------------------ | ------ | ------ | ------------------------------------------------------------------------------------------------------------------------ |
| `vitest`                       | 4.1    | 5.1    | Qwik 2 accepts `vitest` below 5                                                                                          |
| `typescript` (for lint)        | 6.0    | 7.1    | `typescript-eslint` accepts below 6.1. The type check itself uses 7.1 (`typescript-7`)                                   |
| `@qwik.dev/core` and `/router` | 2.0 RC | same   | The newest release. Qwik 1 cannot run on Vite 8. Pages are static HTML, so the risk is in the build and not for visitors |

`npm audit` lists 10 findings. All are in packages that Qwik's router installs for other hosts and for image imports. None of them reaches the built site.

## Visual language

**The one rule.** The law is always set in the serif and its meaning always in the sans, everywhere. A reader can tell them apart without reading a label.

**Pictures.** One harbour, one sun, one light from the upper left. Everything is built from the same parts in `art/harbour.ts` (houses with closed balconies, dome, spire, luzzu, prickly pear, water) and `art/plates.ts` puts one object for each chapter on the same limestone wall. No portraits, no State emblem, no party colours. The home panorama has its own crop for phones. A picture is always shown whole, in a rounded frame, and never behind text.

**Colours.** The interface uses white, one ink, one grey, one link colour and a thin red marker for the current section. All of them come from the pictures. Yellow is kept for one meaning: this copy differs from the official text. Dark mode changes the interface and leaves the pictures as they are.

**Letters.** Schibsted Grotesk for everything except the legal text, which is in Source Serif 4. Headings are semibold and never heavier; size and space make the order clear.

**Layout.** Reading pages use `.shell`: contents on the left, text on the right. On narrow screens the same contents open from a button. Lists are rows with a hairline between them. Boxes are kept for things that are not part of the running text.

## Tests

`npm test` reads `dist/`, so build first. The tests check that:

- every letter and digit of the legal text is on the pages and in the Markdown copies;
- every line of every explanation is there at its level;
- the articles that differ from the official text all say so;
- no link, picture or anchor leads nowhere, and every page can be reached from the home page;
- the sitemap lists exactly the pages, each with its own title, description, address and card;
- structured data says the same as the page;
- old level links, the search, article links and list numbering behave.

## Next

- Replace the legal text with the current official one, then clear `content/official-check.json`.
- Add article 5A (Valletta, 2025) and the four schedules.
- A Maltese version. The official Maltese text is the one that normally counts.
