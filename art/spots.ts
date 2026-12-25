import {
  blue,
  cactus,
  dome,
  dot,
  gold,
  group,
  gull,
  house,
  ink,
  jade,
  light,
  line,
  luzzu,
  path,
  rect,
  red,
  repeat,
  sea,
  shade,
  sky,
  spire,
  stone,
  sun,
} from "./harbour.ts";
import {
  ballot,
  book,
  chair,
  coins,
  court,
  folder,
  fort,
  hourglass,
  paper,
  passport,
  pen,
  radio,
  ship,
  speaker,
  spread,
  table,
} from "./plates.ts";

/* Small drawings that open the parts of a text. Each is 200 by 200, and its
   object stands on the wall that begins at 168. */

const flag =
  rect(38, 26, 8, 142, ink) +
  dot(42, 24, 8, gold) +
  path("M46 34Q82 22 106 34V108Q82 96 46 108Z", light) +
  path("M106 34Q134 48 170 34V108Q134 122 106 108Z", red) +
  path("M60 42h8v-8h8v8h8v8h-8v8h-8v-8h-8z", blue);
const scales =
  rect(96, 40, 8, 116, ink) +
  path("M66 168L78 152H122L134 168Z", ink) +
  line("M38 56L100 48L162 56", ink, 7) +
  dot(100, 44, 10, gold) +
  line("M38 58L18 112M38 58L58 112M162 58L142 112M162 58L182 112", ink, 3) +
  path("M10 110H66Q60 136 38 136Q16 136 10 110Z", red) +
  path("M134 110H190Q184 136 162 136Q140 136 134 110Z", sea);
const shield =
  path(
    "M100 24Q134 44 168 42Q172 124 100 170Q28 124 32 42Q66 44 100 24Z",
    ink,
  ) +
  path("M100 34Q132 52 158 51Q160 118 100 157Z", red) +
  path("M100 34Q68 52 42 51Q40 118 100 157Z", light) +
  line("M70 94l22 22l40 -46", ink, 11);
const bubbles =
  path(
    "M20 36H124Q136 36 136 48V92Q136 104 124 104H66L40 128V104H32Q20 104 20 92Z",
    red,
  ) +
  rect(38, 56, 78, 8, light) +
  rect(38, 76, 52, 8, light) +
  path(
    "M96 88H172Q184 88 184 100V138Q184 150 172 150H168V170L144 150H96Q84 150 84 138V100Q84 88 96 88Z",
    ink,
  ) +
  repeat(3, (i) => dot(112 + i * 22, 119, 6, gold));
const note =
  path("M72 40L156 22V52L72 70Z", ink) +
  rect(72, 44, 9, 100, ink) +
  rect(147, 30, 9, 98, ink) +
  dot(58, 144, 24, red) +
  dot(133, 128, 24, red);
const school =
  path("M56 96V136Q100 164 144 136V96Z", blue) +
  path("M100 48L188 86L100 124L12 86Z", ink) +
  path("M100 58L166 86L100 114L34 86Z", sea) +
  line("M100 86L162 100V138", gold, 5) +
  dot(162, 144, 9, gold);
const tree =
  rect(92, 104, 16, 64, shade) +
  dot(66, 92, 34, sea) +
  dot(134, 92, 34, sea) +
  dot(100, 62, 42, jade) +
  repeat(5, (i) =>
    dot([64, 90, 118, 138, 104][i] ?? 0, [92, 52, 70, 98, 98][i] ?? 0, 6, gold),
  );
const heart =
  path(
    "M100 160C24 108 22 40 66 38Q90 38 100 62Q110 38 134 38C178 40 176 108 100 160Z",
    red,
  ) + line("M56 62Q46 72 50 90", light, 7);
const glass =
  line("M122 118L164 160", ink, 18) +
  dot(86, 84, 56, ink) +
  dot(86, 84, 44, light) +
  line("M62 74h48M62 90h34", blue, 7);
const people = repeat(3, (i) =>
  group(
    [46, 154, 100][i] ?? 0,
    [16, 16, 0][i] ?? 0,
    1,
    dot(0, 62, 21, [shade, stone, shade][i] ?? stone) +
      path(
        "M-34 168V128Q-34 92 0 92Q34 92 34 128V168Z",
        [sea, blue, red][i] ?? red,
      ),
  ),
);
const medal =
  path("M52 24H90L118 92H82Z", red) +
  path("M148 24H110L82 92H118Z", light) +
  path("M136 24H148L118 92H106Z", red) +
  dot(100, 120, 42, ink) +
  dot(100, 120, 36, gold) +
  path(
    "M100 92L108 110L128 112L113 125L118 145L100 134L82 145L87 125L72 112L92 110Z",
    light,
  );
const calendar =
  rect(34, 42, 132, 122, ink) +
  rect(40, 48, 120, 110, light) +
  rect(40, 48, 120, 30, red) +
  rect(64, 30, 9, 28, ink) +
  rect(127, 30, 9, 28, ink) +
  repeat(12, (i) =>
    rect(
      54 + (i % 4) * 25,
      90 + Math.floor(i / 4) * 21,
      14,
      12,
      i === 6 ? red : stone,
    ),
  );
const boxes =
  rect(28, 98, 66, 70, blue) +
  rect(100, 112, 72, 56, red) +
  rect(52, 40, 74, 58, sea) +
  rect(52, 62, 74, 9, light) +
  rect(28, 126, 66, 9, light) +
  rect(100, 134, 72, 9, light);

const OBJECTS: Readonly<Record<string, string>> = {
  flag,
  scales,
  shield,
  bubbles,
  note,
  school,
  tree,
  heart,
  glass,
  people,
  calendar,
  boxes,
  constitution: group(18, 66, 0.48, spread, -4),
  books:
    group(34, 138, 0.62, book(red)) +
    group(44, 112, 0.58, book(blue)) +
    group(40, 86, 0.56, book(sea), -5),
  passport: group(50, 32, 0.58, passport, -8),
  voice: group(48, 104, 0.45, speaker, -12),
  oath: group(26, 38, 0.52, paper, -4) + group(150, 160, 0.44, pen, 24),
  ballot: group(46, 48, 0.46, ballot),
  cabinet:
    group(18, 48, 0.42, chair) +
    group(77, 34, 0.5, chair) +
    group(142, 48, 0.42, chair) +
    group(46, 96, 0.34, table),
  president: medal,
  court: group(35, 78, 0.41, court),
  coins:
    group(24, 146, 0.52, coins(3)) +
    group(72, 146, 0.52, coins(8)) +
    group(124, 146, 0.52, coins(5)),
  folders:
    group(48, 44, 0.56, folder(red), 5) + group(40, 68, 0.56, folder(sea), -4),
  radio: group(26, 82, 0.48, radio),
  time: group(62, 38, 0.6, hourglass),
  home:
    house(26, 78, 72, 90, stone, sea, true) +
    house(98, 44, 78, 124, light, red, true),
  church:
    rect(28, 128, 144, 40, stone) +
    rect(110, 128, 62, 40, shade) +
    group(84, 98, 0.62, spire),
  fort: group(44, 28, 0.6, fort),
  ship: group(24, 146, 0.52, ship),
  boat: group(16, 120, 0.62, luzzu),
  garden: group(98, 168, 0.62, cactus),
  city:
    house(10, 104, 44, 64, light, red, true) +
    house(150, 92, 44, 76, stone, sea, true) +
    group(98, 126, 0.76, dome),
};

export const SPOTS: readonly string[] = Object.keys(OBJECTS);

/** One 200 by 200 drawing: the same sun, sky and wall as the big pictures. */
export const spot = (name: string): string =>
  `<clipPath id="c"><rect width="200" height="200" rx="44"/></clipPath><g clip-path="url(#c)">${
    rect(0, 0, 200, 200, sky) +
    dot(120, 92, 66, sun) +
    group(22, 24, 0.55, gull) +
    rect(0, 168, 200, 32, stone) +
    rect(0, 168, 200, 5, light) +
    rect(0, 182, 200, 4, ink) +
    rect(0, 186, 200, 14, shade) +
    (OBJECTS[name] ?? "")
  }</g>`;
