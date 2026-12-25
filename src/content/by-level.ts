import type { Chapter, LevelId } from "../models/index.ts";

type Lines = Readonly<Record<LevelId, string>>;
type YoungLines = Readonly<Record<Exclude<LevelId, "citizen">, string>>;

/** The first words on the home page. */
export const WELCOME: Lines = {
  "5-year-old":
    "Malta has a very special rule book. It helps to keep everyone safe and free.",
  "10-year-old":
    "Find out who makes the rules in Malta, and which rights are yours.",
  "15-year-old":
    "See who holds power in Malta, what limits them, and what your rights really mean.",
  citizen:
    "Malta's highest law, in words you already use. See who holds power, and which rights are yours.",
};

export const OVERVIEW_LEAD: Lines = {
  "5-year-old":
    "It is the most important rule book in Malta. Everyone must follow it, even the people in charge.",
  "10-year-old":
    "It is Malta's most important law. Every other law has to fit with it.",
  "15-year-old":
    "It is Malta's highest law. It sets up Parliament, the government and the courts, and it protects your rights.",
  citizen:
    "It is Malta's highest law. It says who holds power, what they may do with it, and which rights nobody can take from you.",
};

/** What each chapter is about. For adults this is the summary in chapters.ts. */
const CHAPTER_LINES: Readonly<Record<string, YoungLines>> = {
  "1": {
    "5-year-old":
      "What makes Malta Malta: our flag, our song and our languages.",
    "10-year-old":
      "Malta's flag, anthem, languages and religion, and its promise to work for peace.",
    "15-year-old":
      "What kind of country Malta is: a democratic republic that joins no military alliance.",
  },
  "2": {
    "5-year-old":
      "Malta's big promises about school, fair work and looking after nature.",
    "10-year-old":
      "What every government should work towards, like free schools, fair jobs and clean air.",
    "15-year-old":
      "Goals for every government, from education to the environment. A court cannot enforce them.",
  },
  "3": {
    "5-year-old": "What it means to belong to Malta.",
    "10-year-old": "What a citizen is, and who decides how people become one.",
    "15-year-old":
      "Who is a citizen of Malta, and why most of the details are in ordinary laws.",
  },
  "4": {
    "5-year-old":
      "Things that nobody may do to you, and things that you are free to do.",
    "10-year-old":
      "Your rights: to be safe, to speak, to believe, and to be treated fairly.",
    "15-year-old":
      "The rights that everyone in Malta has, their limits, and how a court protects them.",
  },
  "5": {
    "5-year-old": "Who the President is, and how they get the job.",
    "10-year-old": "How Malta chooses its President, and for how long.",
    "15-year-old":
      "How Parliament chooses the President, how long they serve, and how they can be removed.",
  },
  "6": {
    "5-year-old": "Where grown-ups talk, vote and make the laws.",
    "10-year-old":
      "How people are elected to Parliament, and how they make laws.",
    "15-year-old":
      "Elections, how a bill becomes law, and what it takes to change the Constitution.",
  },
  "7": {
    "5-year-old":
      "The Prime Minister and the ministers, who run the country every day.",
    "10-year-old":
      "Who runs the country every day, and how the Prime Minister gets the job.",
    "15-year-old":
      "How the Prime Minister and the Cabinet are chosen, and what they decide.",
  },
  "8": {
    "5-year-old": "Judges listen to both sides and decide what is fair.",
    "10-year-old":
      "What judges do, how they are chosen, and why nobody may tell them what to decide.",
    "15-year-old":
      "How the courts work, how judges are appointed, and what keeps them independent.",
  },
  "9": {
    "5-year-old": "Where Malta keeps its money, and who checks it.",
    "10-year-old":
      "Where the country's money goes, who may spend it, and who checks.",
    "15-year-old":
      "How Parliament controls public money, and how the Auditor General checks it.",
  },
  "10": {
    "5-year-old": "The people who help Malta to work every day.",
    "10-year-old":
      "The people who work for the country, and how they are chosen fairly.",
    "15-year-old":
      "How public officers are hired and dismissed, and who keeps it fair.",
  },
  "10A": {
    "5-year-old": "The people who look after your town or village.",
    "10-year-old": "How your town or village gets its own elected council.",
    "15-year-old":
      "The elected councils that look after each town and village.",
  },
  "11": {
    "5-year-old": "Some more rules, like being fair on television and at work.",
    "10-year-old":
      "Fair television, fair jobs, and what to do about a law that breaks the Constitution.",
    "15-year-old":
      "Fair broadcasting, fair treatment at work, and how anyone can challenge a law.",
  },
};

export const chapterLines = ({ id, summary }: Chapter): Lines => {
  const young = CHAPTER_LINES[id];
  if (!young) throw new Error(`Chapter ${id} has no lines for children.`);
  return { ...young, citizen: summary };
};
