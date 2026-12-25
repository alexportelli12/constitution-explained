import vm from "node:vm";
import { describe, expect, it } from "vitest";
import {
  LEVEL_SCRIPT,
  linkArticles,
  linkPhrases,
  parseLaw,
  search,
  TRAVEL_SCRIPT,
  type FindEntry,
} from "../src/lib/index.ts";
import { explanation } from "../scripts/explanation.ts";
import { sayable } from "../scripts/spoken.ts";
import { read } from "./site.ts";

describe("links between articles", () => {
  const link = (text: string) =>
    linkArticles(text, (id) =>
      ["2", "46", "47", "96A"].includes(id) ? `/articles/${id}/` : undefined,
    );

  it("links each number in a list", () => {
    expect(link("articles 46, 47 and 96A of this Constitution")).toBe(
      'articles <a href="/articles/46/">46</a>, <a href="/articles/47/">47</a> and <a href="/articles/96A/">96A</a> of this Constitution',
    );
  });
  it("leaves articles of other laws alone", () => {
    expect(link("article 2 of that Act")).toBe("article 2 of that Act");
  });
  it("leaves numbers without an article alone", () => {
    expect(link("article 300, and 47 days")).toBe("article 300, and 47 days");
  });
});

describe("levels of the law", () => {
  it("reads the depth of a line and keeps the letter (i) beside (h)", () => {
    const body =
      "(1) One\n- (h) eight\n- (i) nine\n  - (i) first below nine\n- Provided that";
    expect(parseLaw(body)).toEqual([
      { level: 0, marker: "(1)", text: "One" },
      { level: 1, marker: "(h)", text: "eight" },
      { level: 1, marker: "(i)", text: "nine" },
      { level: 2, marker: "(i)", text: "first below nine" },
      { level: 1, text: "Provided that" },
    ]);
  });
});

describe("what the voice says", () => {
  it("speaks headings, terms and list items as sentences of their own", () => {
    const text = `Malta is neutral (article 1).

## Rights

1. **To life**
   Nobody may take it
2. **To speak**
   - in 1964–2026
   - in Chapter IV

## Words

- **Flag**: white and red
- **Song**: L-Innu Malti
`;
    expect(sayable(explanation(text, 0)).split("\n\n")).toEqual([
      "Malta is neutral.",
      "Rights.",
      "To life.",
      "Nobody may take it.",
      "To speak.",
      "in 1964 to 2026.",
      "in Chapter 4.",
      "Words.",
      "Flag: white and red.",
      "Song: L-Innu Malti.",
    ]);
  });
});

describe("find", () => {
  const entries = JSON.parse(read("dist/find.json")) as FindEntry[];
  const first = (query: string) => search(entries, query)[0]?.title;

  it("goes straight to an article by its number", () => {
    expect(first("41")).toMatch(/^Article 41:/);
    expect(first("article 96a")).toMatch(/^Article 96A:/);
  });
  it("goes to the chapter first when only a number is typed", () => {
    expect(
      search(entries, "4")
        .slice(0, 2)
        .map(({ title }) => title),
    ).toEqual([
      "Chapter 4: Fundamental Rights and Freedoms",
      expect.stringMatching(/^Article 4:/),
    ]);
  });
  it.each([
    ["free speech", "Chapter 4:"],
    ["vote", "Chapter 6:"],
    ["president", "Chapter 5:"],
    ["judges", "Chapter 8:"],
    ["court", "Chapter 8:"],
    ["money", "Chapter 9:"],
    ["television", "Chapter 11:"],
    ["pensions", "Chapter 10:"],
  ])("puts chapters before articles for %s", (query, best) => {
    const found = search(entries, query);
    const kinds = found.map(({ path }) => path.split("/")[1]);
    expect(found[0]?.title.startsWith(best), found[0]?.title).toBe(true);
    expect(kinds).toContain("articles");
    expect(kinds.lastIndexOf("chapters")).toBeLessThan(
      kinds.indexOf("articles"),
    );
  });
  it("answers a whole question with the question that comes closest", () => {
    expect(first("can the police come into my house?")).toBe(
      "Can the police search my home?",
    );
  });
  it("puts an everyday answer before the article it comes from", () => {
    const titles = search(entries, "vote").map(({ title }) => title);
    const article = titles.findIndex((title) => title.startsWith("Article"));
    expect(titles.indexOf("How old must I be to vote?")).toBeLessThan(article);
    expect(titles).toContain("How old must I be to vote?");
  });
  it("finds Maltese words typed without Maltese letters", () => {
    const entry = {
      kind: "",
      title: "Il-Kostituzzjoni ta' Għawdex",
      path: "/",
      summary: "",
      text: "",
    };
    expect(search([entry], "ghawdex")).toEqual([entry]);
  });
  it("finds nothing for nonsense or an empty box", () => {
    expect(search(entries, "zzzz")).toEqual([]);
    expect(search(entries, "  ?")).toEqual([]);
  });
});

describe("reading level when a page opens", () => {
  /** Runs the script from the page against its four radio buttons. */
  const levelFor = (
    query: string,
    saved: string | null,
  ): string | undefined => {
    const inputs = ["5-year-old", "10-year-old", "15-year-old", "citizen"].map(
      (value) => ({
        value,
        checked: value === "citizen",
      }),
    );
    vm.runInNewContext(LEVEL_SCRIPT, {
      URLSearchParams,
      location: { search: query },
      localStorage: { getItem: () => saved },
      document: { querySelectorAll: () => inputs },
    });
    // Reason: in a browser, checking one radio button clears the others.
    return inputs
      .toSorted(
        (a, b) => Number(a.value === "citizen") - Number(b.value === "citizen"),
      )
      .find((input) => input.checked)?.value;
  };

  it.each(["5-year-old", "10-year-old", "15-year-old", "citizen"])(
    "follows an old link to the level %s, even if another one is saved",
    (level) => {
      expect(levelFor(`?level=${level}`, "10-year-old")).toBe(level);
    },
  );
  it("uses the saved level when the link has none, or a wrong one", () => {
    expect(levelFor("", "5-year-old")).toBe("5-year-old");
    expect(levelFor("?level=dog", "15-year-old")).toBe("15-year-old");
  });
  it("starts with adults", () => {
    expect(levelFor("", null)).toBe("citizen");
  });
});

describe("the picture that travels between two pages", () => {
  /** Leaves a page with these pictures on it, and says which ones move. */
  const moving = (
    from: string,
    to: string,
    pictures: { chapter: string; left?: number }[],
  ): string[] => {
    const origin = "https://example.org";
    const images = pictures.map(({ chapter, left = 0 }) => ({
      dataset: { travels: chapter } as Record<string, string>,
      getBoundingClientRect: () => ({
        width: 300,
        left,
        right: left + 300,
        top: 100,
        bottom: 300,
      }),
    }));
    const listeners: Record<string, (event: unknown) => void> = {};
    vm.runInNewContext(TRAVEL_SCRIPT, {
      URL,
      innerWidth: 1000,
      innerHeight: 800,
      location: { href: origin + from },
      addEventListener: (name: string, run: (event: unknown) => void) => {
        listeners[name] = run;
      },
      document: {
        documentElement: { dataset: {} },
        querySelector: () => null,
        querySelectorAll: () => images,
      },
    });
    listeners.pageswap?.({
      viewTransition: {},
      activation: { entry: { url: origin + to } },
    });
    return images
      .filter(({ dataset }) => "moving" in dataset)
      .map(({ dataset }) => dataset.travels ?? "");
  };
  const shelf = [
    { chapter: "3" },
    { chapter: "4", left: 320 },
    { chapter: "10A", left: 640 },
    { chapter: "11", left: 1200 },
  ];

  it("is the one of the chapter that opens, and its neighbours stay", () => {
    expect(moving("/", "/chapters/4/", shelf)).toEqual(["4"]);
    expect(moving("/", "/chapters/10A/", shelf)).toEqual(["10A"]);
  });
  it("goes back to the card it came from", () => {
    expect(moving("/chapters/4/", "/", [{ chapter: "4" }])).toEqual(["4"]);
  });
  it("is none when the picture is out of sight or the page has no chapter", () => {
    expect(moving("/", "/chapters/11/", shelf)).toEqual([]);
    expect(moving("/", "/history/", shelf)).toEqual([]);
  });
});

describe("phrases that light up together", () => {
  it("marks each phrase and loses none of the words around it", () => {
    const law = "If A clashes, this wins and A is void.";
    const parts = linkPhrases(law, ["If A clashes", "this wins", "A is void"]);
    expect(parts.map(({ text }) => text).join("")).toBe(law);
    expect(parts.map(({ pair }) => pair)).toEqual([
      1,
      undefined,
      2,
      undefined,
      3,
      undefined,
    ]);
  });

  it("stops the build when a phrase is no longer in the law", () => {
    expect(() => linkPhrases("The new wording.", ["The old"])).toThrow();
  });
});
