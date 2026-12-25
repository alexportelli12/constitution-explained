# PLANNING.md — how the site is designed and built

## Goal

Everyone in Malta can read their Constitution and understand it, whatever their age. The legal text is always there in full. The explanations never replace it.

## The idea

The site is a reader, not a poster. It behaves like a good reference work: the contents stay beside the text, search is one key away, and the law and what it means stand side by side. The pictures bring the colour and the interface stays out of their way.

## Pages

| Route               | Content comes from                                       |
| ------------------- | -------------------------------------------------------- |
| `/`                 | A bit of everything                                      |
| `/overview/`        | `content/overview/`                                      |
| `/chapters/`        | `src/content/chapters.ts`                                |
| `/chapters/[id]/`   | `content/explain/` and `content/plain-words.json`        |
| `/articles/[n]/`    | `content/legal/`, `content/plain-words.json`             |
| `/schedules/`       | `content/legal/schedules.md`, `content/plain-words.json` |
| `/questions/`       | `content/questions.json`                                 |
| `/words/`           | `content/words.json`                                     |
| `/history/`         | `content/history/`, `content/timeline.json`              |
| `/for/[level]/`     | `content/explain/`                                       |
| `/find/`, `/about/` | The pages themselves                                     |

Addresses of the old site still work, including `?level=5-year-old`, `10-year-old`, `15-year-old` and `citizen`. Repealed articles (25 to 28, 30 and 31) have one line each, so they stay on the page of chapter 3 and their addresses redirect there.

## How a build works

1. `scripts/build-content.ts` reads `content/` and writes `src/generated/content.json`. `src/lib/law.ts` turns the legal files into lines with their level, without adding or dropping a character. `scripts/explanation.ts` gives every explanation its shape (parts with a drawing, tables of terms, dates, steps, boxes), and it is the only place where Markdown becomes HTML.
2. `scripts/build-assets.ts` draws `art/` into `public/art/` and copies the fonts.
3. Vite builds the client, and Qwik writes each page as HTML.
4. `scripts/finish-build.ts` adds what is not a page: Markdown copies, `llms.txt`, the search list, the sitemap, `robots.txt`, the web manifest, the social cards and `404.html`.

## Decisions

- **Links load pages.** There is no client-side router at work. Pages are small, the browser prerenders the next one when a link is about to be used (speculation rules), and the change is animated (view transitions). A chapter picture keeps one name on every page, so it travels from its card to the top of the chapter.
- **The page works before any script.** The level switch is four radio buttons and CSS. Scripts add memory, reading aloud, search and the theme button. The menus are `popover` elements and the search window is a `<dialog>`, so the browser handles focus and Escape. Their code loads after the page, and only the part that the page's buttons need.
- **Three inline scripts run while the page loads**, so that nothing flashes: theme, reading level, and the place of the current article in the contents (`src/lib/inline.ts`).
- **Reading fonts are `font-display: optional`.** On a slow first visit the text keeps the fallback font, which is adjusted to the same width, and nothing moves or repaints.
- **The styles are inside each page** (`inlineStylesUpToBytes` in `vite.config.ts`, about 9 kB compressed). With a separate file the parser stops at the first inline script until the styles arrive, and browsers then sometimes painted the header alone, a frame before the text. A test fails if the styles outgrow the limit.
- **Each article says how it compares with the official text.** The repository's copy differs from the official one in 30 articles. Changing the legal text is the owner's decision, so the site shows the copy in full and says what is different. The plain-words summaries follow the official text.
- **Explanations that say something wrong have a note beside them** (`src/content/notes.ts`), because the texts themselves are the owner's.
- **Nothing is tracked.** Reading level and theme stay in the browser's own storage.

### Versions held back

| Package                        | Used   | Newest | Why                                                                                                                      |
| ------------------------------ | ------ | ------ | ------------------------------------------------------------------------------------------------------------------------ |
| `vitest`                       | 4.1    | 5.1    | Qwik 2 accepts `vitest` below 5                                                                                          |
| `typescript` (for lint)        | 6.0    | 7.1    | `typescript-eslint` accepts below 6.1. The type check itself uses 7.1 (`typescript-7`)                                   |
| `@qwik.dev/core` and `/router` | 2.0 RC | same   | The newest release. Qwik 1 cannot run on Vite 8. Pages are static HTML, so the risk is in the build and not for visitors |

`npm audit` finds nothing. Qwik's router still asks for older versions of six packages with known vulnerabilities, so `overrides` in `package.json` gives it the repaired ones. They are only used in the build. Remove an override once the router asks for a safe version itself.

## Visual language

**The one rule.** The law is always set in the serif and its meaning always in the sans, everywhere. A reader can tell them apart without reading a label.

**Pictures.** One harbour, one sun, one light from the upper left. Everything is built from the same parts in `art/harbour.ts` (houses with closed balconies, dome, spire, luzzu, prickly pear, water) and `art/plates.ts` puts one object for each chapter on the same limestone wall. No portraits, no State emblem, no party colours. Each chapter and period has two drawings: a plate (600 by 400) and a wide one with open sky on its left, where the page puts its title. The wide drawing contains the plate exactly, so one can lie over the other.

**Day and night.** Each picture file has two sets of colours. The browser picks one from the `color-scheme` of the element around the image (`art/night.ts`), so dark mode shows the same harbour by moonlight with its windows lit. The footer always shows it at night.

**Colours.** The interface uses white, one ink, one grey, one link colour and a red marker for where you are. The sky, sea and sun come from the pictures. The note yellow has one meaning: this copy differs from the official text.

**Letters.** Mona Sans for everything except the legal text, which is in Source Serif 4. Headings are medium weight and slightly wide; size and space make the order clear. Its fixed-width figures look like typewriter text, so `tabular-nums` is not used.

**The mark.** Four open books, one for each reading age, that meet as a Maltese cross. It is in `art/mark.ts` for files and `src/components/svgs/Logo.tsx` for the page; change both together.

**The reader comes first.** The home page asks who is reading. The answer is the reading level of the whole site: it changes the opening words, what each chapter is about (`src/content/by-level.ts`) and the texts, and it is remembered. Everyday questions come before chapters, and an answer comes before the article behind it, also in the search.

**The law stays one step away.** Pages say what something means first. The exact words are closed under "The exact words of the law" at the end of a chapter, open on the page of each article, and listed in full on `/find/`.

**Movement.** All of it is in one block at the end of `src/global.css`, inside `prefers-reduced-motion: no-preference`. The rules:

- Movement explains something: where a picture went, which words of the law match which words of the meaning, how far down the page you are.
- Things move but are never hidden while they wait. Without support for scroll-driven animations, everything is simply in place.
- Only `transform`, `translate`, `scale` and `opacity` move, apart from the opening of a question, the colour of the matching phrases, the change of theme, and the ring on "Listen" while it speaks.
- The same few movements are used everywhere: hairlines draw themselves, rows lean towards the pointer, headings and cards come up a little as they arrive, a red marker slides to where you are, and running text never moves.
- Changing the theme lets night fall from the top of the page, or day come up from the bottom. The moon rises in every footer, driven only by the scroll.
- One picture travels from a card to the chapter page, and back. `TRAVEL_SCRIPT` names only that one. Cards show the same 3:2 drawing as the page, so nothing may crop or enlarge the drawing inside its frame; the frame itself may grow.
- What moves by itself for longer than five seconds can be paused (the harbour on the home page).

**Layout.** Reading pages use `.shell`: contents on the left, text on the right. On narrow screens the same contents open from a button. Lists are rows with a hairline between them. Boxes are kept for things that are not part of the running text.

**Chapters.** Wherever a chapter is offered it is a `Poster`: standing in a group, or lying down when it is alone. Every page that is read from top to bottom ends with one, so there is always a next step. The picture that appears when a page is shared looks like its poster; `src/content/cards.ts` lists them.

## The voice

One storyteller's voice (Gemini 3.8 Flash TTS, "Algieba") reads the overview, the chapters and the history at four levels, and the meaning of each article. It was chosen from six recordings of the same text by three blind comparisons with an audio model. The recordings are in Git because a build must not need a paid key. `content/voice/voices.json` holds a hash of the words of each one, and a text whose words have changed loses its Listen button until it is recorded again.

## Tests

`npm test` reads `dist/`, so build first. The tests check that:

- every letter and digit of the legal text is on the pages and in the Markdown copies;
- every line of every explanation is there at its level;
- the four schedules are complete;
- chapters come before articles in the search;
- the voice speaks headings and list items as sentences, and leaves out article references;
- no link, picture or anchor leads nowhere, and every page can be reached from the home page;
- the sitemap lists exactly the pages, each with its own title, description, address and card;
- structured data says the same as the page;
- the lines quoted on the home page are still in the texts they come from;
- old level links, the search, article links and list numbering behave.

## Next

- A Maltese version. The official Maltese text is the one that normally counts.
