import type { Chapter } from "../models/index.ts";

export const CHAPTERS: readonly Chapter[] = [
  {
    id: "1",
    numeral: "I",
    title: "The Republic of Malta",
    summary:
      "What kind of country Malta is: a neutral republic with its own flag, anthem, religion and languages.",
    picture:
      "Valletta across the harbour, with its dome, its spire and its painted balconies. A blue, red and yellow luzzu floats in front, an eye painted on its bow.",
  },
  {
    id: "2",
    numeral: "II",
    title: "Declaration of Principles",
    summary:
      "The aims that must guide every government, from work and schools to culture and the environment.",
    picture:
      "Three large books stacked on a limestone wall in the sun, with prickly pears growing beside them.",
  },
  {
    id: "3",
    numeral: "III",
    title: "Citizenship",
    summary:
      "Who belongs to Malta as a citizen, and what ordinary laws decide about it.",
    picture:
      "A red passport with a gold globe on its cover stands on a limestone wall in front of the sun.",
  },
  {
    id: "4",
    numeral: "IV",
    title: "Fundamental Rights and Freedoms",
    summary:
      "The rights that everyone in Malta has, and what you can do in court if they are broken.",
    picture:
      "A red megaphone on a limestone wall, sounding out across a bright sky.",
  },
  {
    id: "5",
    numeral: "V",
    title: "The President",
    summary:
      "How the President is chosen, for how long, and who steps in when the President is away.",
    picture:
      "A signed document with a gold seal and a red ribbon, beside a green quill in an inkwell.",
  },
  {
    id: "6",
    numeral: "VI",
    title: "Parliament",
    summary:
      "Elections, members of Parliament and how laws are made, including changes to the Constitution itself.",
    picture:
      "A ballot paper with a tick goes into a blue and green ballot box.",
  },
  {
    id: "7",
    numeral: "VII",
    title: "The Executive",
    summary:
      "The Prime Minister, the Cabinet and the people who run the government every day.",
    picture:
      "Three high-backed chairs behind a table with papers and microphones, ready for a meeting of the Cabinet.",
  },
  {
    id: "8",
    numeral: "VIII",
    title: "The Judiciary",
    summary:
      "The courts, how judges are chosen, and what keeps them independent and honest.",
    picture:
      "A courthouse with six limestone columns and a triangular pediment.",
  },
  {
    id: "9",
    numeral: "IX",
    title: "Finance",
    summary:
      "How public money comes in, who may spend it and who checks the accounts.",
    picture:
      "Three stacks of gold coins of different heights, one resting on two thick books.",
  },
  {
    id: "10",
    numeral: "X",
    title: "The Public Service",
    summary:
      "The people who work for the public, and the rules for hiring them fairly.",
    picture:
      "A green folder and a red folder, full of papers, on a limestone wall.",
  },
  {
    id: "10A",
    numeral: "XA",
    title: "Local Councils",
    summary:
      "One short article that gives every town and village an elected council.",
    picture:
      "A Maltese street of limestone houses with closed wooden balconies in red, green and blue, behind a hedge of prickly pears.",
  },
  {
    id: "11",
    numeral: "XI",
    title: "Miscellaneous",
    summary:
      "Fair broadcasting, fairness at work, challenging a law, and what the words mean.",
    picture:
      "A red radio with a raised aerial and a large dial, on a limestone wall.",
  },
];

/** The chapters under the headings a newcomer would look for, in their order. */
export const CHAPTER_GROUPS: readonly {
  title: string;
  chapters: readonly string[];
}[] = [
  { title: "The country", chapters: ["1", "2", "3"] },
  { title: "Your rights", chapters: ["4"] },
  { title: "Who governs", chapters: ["5", "6", "7", "8"] },
  { title: "Running the State", chapters: ["9", "10", "10A", "11"] },
];
