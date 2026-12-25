import { SPOTS } from "../art/spots.ts";

/** Which drawing fits a heading: the first rule that matches and is not used yet. */
const RULES: readonly (readonly [RegExp, readonly string[]])[] = [
  [/capital city|town|local council|leaves open/i, ["city", "home"]],
  [/symbol|flag|identity|what else changed|why it happened/i, ["flag"]],
  [/religion|church/i, ["church"]],
  [/song|anthem/i, ["note"]],
  [/language/i, ["bubbles"]],
  [/knights|ruled/i, ["fort"]],
  [
    /island|neighbours|commonwealth|other countr|another country|abroad|diplomatic/i,
    ["boat", "ship", "passport"],
  ],
  [
    /neutral|peace|protect|safety|limits|legal protection|stay honest/i,
    ["shield", "scales"],
  ],
  [
    /accused|judge|court|unfair|enforcing|disciplin|independent/i,
    ["court", "scales", "books"],
  ],
  [/education|school|kids|young/i, ["school"]],
  [/nature|environment/i, ["tree", "garden"]],
  [
    /pension|how long|\bterm\b|temporary|away|leaves or|yearly|not go to plan|over time|not finished|last/i,
    ["time", "calendar"],
  ],
  [
    /money|fund|budget|spend|pay|financ|account|salar|economy|bread|auditor/i,
    ["coins", "folders", "glass"],
  ],
  [/vot|elect|say, slowly|getting a say/i, ["ballot", "calendar"]],
  [
    /law is made|parliament|rule-making|structure|set up|bill/i,
    ["cabinet", "constitution"],
  ],
  [/president|republic|leader of/i, ["president", "flag"]],
  [
    /promise|oath|swearing|starting the job|appoint|hiring|agreed|proposed/i,
    ["oath", "folders"],
  ],
  [
    /voice|speak|media|television|radio|broadcast|freedoms|the argument/i,
    ["voice", "radio"],
  ],
  [/equal|fair|compare/i, ["scales", "people"]],
  [/badly|wrong|trouble/i, ["court", "shield", "glass"]],
  [/giugno/i, ["people"]],
  [/brave/i, ["shield"]],
  [/rule book/i, ["constitution"]],
  [/still friends|goodbye/i, ["ship"]],
  [/growing|keeps/i, ["tree"]],
  [/new good things|big changes/i, ["calendar"]],
  [/club/i, ["people"]],
  [/asking|own government/i, ["cabinet"]],
  [/changed in 1974/i, ["president"]],
  [/how it was done/i, ["oath"]],
  [/^power$/i, ["scales"]],
  [/^(your )?rights$/i, ["shield"]],
  [/home|belongings/i, ["home"]],
  [/citizen|becoming/i, ["passport", "people"]],
  [
    /need it|welfare|kindness|mercy|pardon|good life|why it matters|matters/i,
    ["heart"],
  ],
  [/war\b/i, ["shield"]],
  [
    /join britain|two plans|years between|independence|taken away/i,
    ["ship", "bubbles", "flag"],
  ],
  [
    /check|watch|oversight|auditor|terms|small print|understanding|mean|key |facts|note|numbers/i,
    ["glass", "books"],
  ],
  [
    /work|job|service|helper|roles|holds power|who does|minister|cabinet|who |people/i,
    ["people", "cabinet", "boxes", "folders"],
  ],
  [
    /rule|law|constitution|goals|inside|cover|highest|authority|what /i,
    ["constitution", "books", "oath"],
  ],
];

/** When no word in the heading helps, or its drawing is taken. */
const CHAPTER: Readonly<Record<string, readonly string[]>> = {
  "1": ["flag", "boat"],
  "2": ["books", "heart", "boxes"],
  "3": ["passport", "folders"],
  "4": ["voice", "shield"],
  "5": ["president", "oath"],
  "6": ["ballot", "cabinet"],
  "7": ["cabinet", "people"],
  "8": ["court", "scales"],
  "9": ["coins", "glass"],
  "10": ["folders", "people"],
  "10A": ["city", "home"],
  "11": ["radio", "glass"],
};

/** Never the same drawing twice in one text; then it is better to have none. */
export const drawingFor = (
  heading: string,
  chapter: string | undefined,
  used: Set<string>,
): string | undefined => {
  const wanted = [
    ...RULES.filter(([rule]) => rule.test(heading)).flatMap(
      ([, names]) => names,
    ),
    ...(CHAPTER[chapter ?? ""] ?? []),
    "constitution",
    "books",
    "folders",
    "calendar",
    "glass",
  ];
  const name = wanted.find((n) => !used.has(n));
  if (name === undefined) return undefined;
  if (!SPOTS.includes(name)) throw new Error(`There is no drawing "${name}".`);
  used.add(name);
  return name;
};
