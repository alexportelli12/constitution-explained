import vm from "node:vm";
import { describe, expect, it } from "vitest";
import {
  LEVEL_SCRIPT,
  linkArticles,
  linkPhrases,
  parseLaw,
  search,
  type FindEntry,
} from "../src/lib/index.ts";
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

describe("numbering of the law", () => {
  const shape = (text: string) =>
    parseLaw(text).map(({ level, marker }) => `${level}${marker ?? ""}`);

  it("tells the letter (i) from the roman number (i)", () => {
    expect(shape("(1) One\n(h) eight\n(i) nine\n(j) ten")).toEqual([
      "0(1)",
      "1(h)",
      "1(i)",
      "1(j)",
    ]);
    expect(
      shape("(1) One\n(a) first\n(i) below\n(ii) below\n(b) second"),
    ).toEqual(["0(1)", "1(a)", "2(i)", "2(ii)", "1(b)"]);
  });
});

describe("find", () => {
  const entries = JSON.parse(read("dist/find.json")) as FindEntry[];
  const first = (query: string) => search(entries, query)[0]?.title;

  it("goes straight to an article by its number", () => {
    expect(first("41")).toMatch(/^Article 41:/);
    expect(first("article 96a")).toMatch(/^Article 96A:/);
  });
  it("understands everyday words and whole questions", () => {
    expect(first("free speech")).toMatch(/^Article 41:/);
    expect(first("can the police come into my house?")).toBe(
      "Can the police search my home?",
    );
  });
  it("puts an everyday answer before the article it comes from", () => {
    expect(first("vote")).toBe("How old must I be to vote?");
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
