import {
  ink,
  blue,
  sea,
  jade,
  gold,
  red,
  light,
  stone,
  shade,
  sky,
  stars,
  sun,
  repeat,
  rect,
  path,
  line,
  dot,
  group,
  gull,
  cloud,
  house,
  dome,
  spire,
  luzzu,
  cactus,
  water,
  sail,
} from "./harbour.ts";
const white = "#ffffff";
const print = (
  x: number,
  y: number,
  n: number,
  w: number,
  c: string = blue,
): string =>
  repeat(n, (i) => rect(x, y + 13 * i, i === n - 1 ? w * 0.7 : w, 4, c));
export const book = (c: string, w = 225): string =>
  path(`M${w} 0H19Q-2 0 0 21Q0 41 19 41H${w}Z`, c) +
  path(`M${w - 3} 7H25Q7 7 9 21Q9 34 25 34H${w - 3}Z`, light) +
  rect(29, 15, w - 32, 3, stone) +
  rect(18, 23, w - 21, 3, stone);
export const spread =
  path(
    "M0 39Q68 23 173 60Q277 18 347 39V190Q250 165 174 207Q62 166 0 190Z",
    ink,
  ) +
  path(
    "M9 32Q100 19 173 52Q240 14 338 31V180Q245 161 173 198Q90 165 9 180Z",
    red,
  ) +
  path(
    "M18 10Q103 0 173 45Q246 6 329 10V170Q246 151 173 190Q93 151 18 170Z",
    light,
  ) +
  path("M173 45Q238 6 329 10V170Q247 151 173 190Z", stone) +
  repeat(7, (i) =>
    line(
      `M43 ${40 + i * 15}q65 2 100 21M203 ${61 + i * 15}q45 -23 99 -21`,
      sea,
      4,
    ),
  ) +
  path("M260 15L285 12V98L272 87L260 103Z", red);
const wall =
  rect(0, 0, 600, 78, stone) +
  rect(0, 0, 600, 9, light) +
  path("M0 35H600V78H0ZM125 10H600V18H94Z", shade) +
  rect(0, 35, 600, 7, ink) +
  line("M86 46V78M318 46V78M548 46V78", stone, 4);
const skyline =
  group(444, 147, 0.86, dome) +
  group(124, 147, 0.78, spire) +
  repeat(9, (i) =>
    house(
      34 + 59 * i,
      201 - (i % 3) * 18,
      61,
      126,
      i % 2 ? stone : light,
      i % 2 ? sea : red,
      true,
    ),
  ) +
  path("M14 299L52 242H263L318 272L459 238H551L586 312H14Z", shade) +
  path("M14 301L52 242H105L86 311ZM318 272L459 238L472 309H315Z", stone) +
  repeat(5, (i) => rect(127 + i * 24, 256, 11, 21, ink));
const globe =
  dot(0, 0, 55, gold) +
  dot(0, 0, 49, red) +
  line(
    "M0 -50C-35 -22 -35 22 0 50C35 22 35 -22 0 -50M-50 0H50M-43 -25H43M-43 25H43",
    gold,
    5,
  );
export const passport =
  path(
    "M0 19Q0 0 20 0H156Q171 0 171 18V218Q171 233 153 233H18Q0 233 0 215Z",
    ink,
  ) +
  rect(10, 6, 155, 221, light) +
  path(
    "M0 12Q0 0 14 0H143Q158 0 158 15V202Q158 218 143 218H15Q0 218 0 204Z",
    red,
  ) +
  rect(10, 2, 6, 214, "#ad2c2d") +
  group(87, 98, 1, globe) +
  rect(48, 175, 79, 7, gold);
export const speaker =
  path("M-12 33H32L21 130L-13 128Z", ink) +
  path("M-48 -31H11V31H-48Q-70 3 -48 -31Z", sea) +
  path("M-32 -44H45Q155 -81 195 -115V115Q132 72 45 44H-32Z", red) +
  path("M-32 19H47L191 55V112L45 44H-32Z", "#a43031") +
  rect(10, -44, 27, 88, light) +
  path("M195 -117C243 -117 243 117 195 117C146 117 146 -117 195 -117", gold) +
  path("M199 -94C231 -94 231 94 199 94C168 94 168 -94 199 -94", ink) +
  line("M260 -59l40 -24M266 0h52M260 59l40 24", red, 10);
export const pen =
  path(
    "M0 0L-27 -57L-19 -100L-29 -121L-18 -117Q-23 -228 0 -270Q33 -218 21 -163L10 -142L22 -148Q29 -67 0 0Z",
    sea,
  ) +
  path("M0 0L-27 -57L-19 -100L-29 -121L-18 -117Q-23 -228 0 -270Z", jade) +
  line("M0 -220V22", ink, 5);
export const paper =
  path("M0 0H208Q191 101 211 214H9Q-14 145 0 0", stone) +
  path("M11 0H222Q202 101 221 209H18Q-3 145 11 0", light) +
  rect(40, 22, 106, 10, ink) +
  print(38, 51, 6, 135) +
  line("M45 163Q96 108 80 165Q75 183 97 158T121 167L149 163", ink, 4) +
  path("M155 174L142 237L166 219L182 235L194 170Z", red) +
  dot(175, 168, 31, shade) +
  dot(175, 168, 23, gold);
export const ballot =
  rect(0, 106, 243, 156, blue) +
  rect(188, 106, 55, 156, ink) +
  rect(-7, 100, 258, 23, sea) +
  path("M-7 100L31 54H214L251 100", jade) +
  rect(47, 76, 151, 9, ink) +
  path("M70 81L59 -41L179 -53L188 81Z", light) +
  path("M70 81L59 -41L75 -43L84 81Z", stone) +
  line("M95 13l26 24l34 -55", sea, 10) +
  rect(57, 147, 73, 81, light) +
  repeat(
    3,
    (i) =>
      rect(70, 160 + 21 * i, 10, 10, red) + rect(87, 162 + 21 * i, 32, 5, blue),
  );
export const chair =
  path("M0 152V28Q0 0 26 0H82Q108 0 108 28V152Z", ink) +
  rect(10, 30, 87, 104, blue) +
  rect(45, 133, 18, 65, ink);
export const table =
  path("M0 0H315L394 79V102H-79V79Z", shade) +
  path("M0 0H315L394 79H-79Z", stone) +
  rect(-65, 102, 445, 55, ink) +
  repeat(
    3,
    (i) =>
      path(`M${i * 122 + 8} 29h69l12 28h-87Z`, white) +
      line(`M${i * 122 + 25} 45v-56l-13 -16`, ink, 5) +
      dot(i * 122 + 12, -27, 7, red),
  );
export const court =
  rect(0, 0, 324, 155, shade) +
  rect(16, 25, 292, 127, ink) +
  repeat(6, (i) =>
    group(
      i * 54 + 7,
      16,
      1,
      rect(5, 0, 29, 134, stone) +
        rect(5, 0, 10, 134, light) +
        rect(0, 0, 39, 13, light) +
        rect(0, 117, 39, 14, stone) +
        rect(-3, 130, 45, 6, light),
    ),
  ) +
  path("M-22 0L162 -98L346 0V20H-22Z", stone) +
  path("M17 -5L162 -82L307 -5Z", shade) +
  path("M-32 0L162 -108L356 0H336L162 -92L-12 0Z", light) +
  rect(-24, 4, 372, 10, light) +
  dot(162, -37, 24, stone) +
  dot(162, -37, 16, light) +
  repeat(3, (i) =>
    rect(-14 - i * 12, 147 + i * 14, 352 + i * 24, 14, i === 1 ? shade : stone),
  );
export const coins = (n: number): string =>
  repeat(n, (i) =>
    group(
      0,
      -i * 21,
      1,
      rect(0, 0, 113, 22, shade) +
        rect(6, 0, 83, 17, gold) +
        repeat(5, (j) => rect(11 + j * 7, 0, 3, 17, light)) +
        rect(0, -3, 113, 5, stone),
    ),
  );
export const folder = (c: string): string =>
  path("M-6 175V0H92L123 25H249V175Z", c) +
  rect(3, 34, 237, 135, light) +
  print(15, 48, 3, 166) +
  path("M-7 176L-36 60H66L92 78H223L249 176", c) +
  rect(18, 100, 87, 39, stone) +
  rect(29, 114, 64, 8, ink);
export const radio =
  line("M60 7L258 -121", ink, 6) +
  dot(258, -121, 8, red) +
  line("M53 8V-24H219V8", sea, 13) +
  rect(0, 0, 303, 185, ink) +
  rect(0, 0, 290, 173, red) +
  rect(18, 16, 254, 36, light) +
  repeat(30, (i) => rect(29 + i * 8, 22, 3, i % 4 ? 10 : 21, ink)) +
  rect(181, 16, 6, 36, sea) +
  repeat(7, (i) => rect(20, 68 + i * 13, 140, 6, ink)) +
  dot(220, 111, 46, ink) +
  dot(220, 111, 34, stone) +
  line("M220 111l18 -24", ink, 6);
export const fort =
  path("M0 238L29 37H194L236 238Z", shade) +
  path("M0 238L29 37H137L128 238Z", stone) +
  rect(19, 24, 186, 22, light) +
  repeat(5, (i) => rect(20 + i * 40, 0, 24, 32, stone)) +
  repeat(3, (i) => rect(46 + i * 31, 80, 10, 34, ink)) +
  path("M56 238V170A21 21 0 0 1 98 170V238", ink);
export const ship =
  path("M0 0H295L250 48H57Z", ink) +
  path("M15 12H275L264 24H30Z", red) +
  line("M152 0V-238M60 0V-162M230 0V-162", ink, 6) +
  repeat(3, (i) =>
    group(
      [60, 152, 250][i] ?? 0,
      -15,
      i === 1 ? 1 : 0.64,
      path(
        "M-48 0Q-69 -52 -49 -103H48Q31 -55 54 0ZM-35 -117Q-51 -159 -33 -198H34Q17 -154 37 -117Z",
        light,
      ) + line("M-56 -105H55M-41 -200H42", ink, 5),
    ),
  );
const firework = (c: string): string =>
  repeat(14, (i) =>
    group(
      0,
      0,
      1,
      line("M0 -18V-58", c, 5) + dot(0, -72, 4, c),
      (i * 360) / 14,
    ),
  );
export const hourglass =
  path(
    "M0 0H130Q129 69 77 103Q130 153 130 210H0Q0 151 54 103Q0 65 0 0",
    light,
  ) +
  path(
    "M16 40H114Q91 92 66 103L63 150L59 102Q29 84 16 40M9 203L63 150L123 203",
    gold,
  ) +
  rect(-10, -13, 150, 18, red) +
  rect(-10, 204, 150, 18, red) +
  rect(-4, 5, 6, 199, ink) +
  rect(128, 5, 6, 199, ink);
const objects: Readonly<Record<string, string>> = {
  overview: group(117, 136, 1.04, spread, -4),
  2:
    group(117, 273, 1.4, book(red)) +
    group(138, 222, 1.25, book(blue)) +
    group(135, 172, 1.22, book(sea), -7) +
    group(420, 420, 1.15, cactus),
  3: group(186, 96, 1.08, passport, -12),
  4: group(177, 208, 1.02, speaker, -15),
  5:
    group(120, 105, 1.12, paper, -5) +
    group(400, 275, 0.99, pen, 26) +
    rect(370, 291, 71, 41, ink) +
    rect(380, 276, 51, 22, blue),
  6: group(170, 78, 0.96, ballot),
  7:
    group(107, 117, 0.86, chair) +
    group(238, 85, 1.1, chair) +
    group(395, 117, 0.86, chair) +
    group(152, 194, 0.94, table),
  8: group(146, 154, 0.96, court),
  9:
    group(105, 288, 1.17, book(sea)) +
    group(85, 242, 1.12, book(red)) +
    group(132, 219, 1, coins(4)) +
    group(288, 306, 1.06, coins(9)) +
    group(420, 308, 0.96, coins(5)),
  10:
    group(182, 116, 1.08, folder(red), 5) +
    group(143, 161, 1.01, folder(sea), -5),
  11: group(151, 150, 1.0, radio),
  "era-3":
    group(125, 280, 1.24, book(red)) +
    group(179, 65, 0.98, paper, 4) +
    group(308, 224, 0.73, pen, 36),
  "era-5":
    group(102, 282, 1.2, book(red)) +
    group(116, 242, 1.03, book(sea)) +
    group(321, 87, 1.09, hourglass),
};
const SCENES = ["1", "10A", "era-1", "era-2", "era-4"];
const SEASIDE = ["1", "era-1", "era-2", "era-4"];

/** What stands in front of the sky, in the 600 by 400 of a plate. */
const subject = (key: string, ground: string): string => {
  const town =
    house(48, 176, 135, 188, stone, sea, true) +
    house(180, 94, 152, 270, light, red, true) +
    house(330, 154, 112, 185, stone, blue, true) +
    house(439, 129, 114, 201, light, sea, true);
  const scenes: Readonly<Record<string, () => string>> = {
    "1": () =>
      skyline +
      ground +
      group(190, 273, 0.73, luzzu) +
      group(107, 311, 0.59, sail),
    "10A": () =>
      town +
      ground +
      group(103, 409, 0.96, cactus) +
      group(526, 412, 1.14, cactus),
    "era-1": () =>
      group(45, 106, 0.87, fort) + ground + group(224, 298, 1, ship),
    "era-2": () =>
      group(147, 204, 0.88, spire) +
      house(61, 235, 77, 79, light, red, true) +
      house(137, 243, 64, 59, stone, sea, true) +
      house(200, 254, 64, 69, light, red, true) +
      ground +
      group(238, 307, 2.53, sail) +
      group(447, 345, 1.19, sail) +
      group(60, 317, 0.92, sail),
    "era-4": () =>
      group(230, 110, 1.03, firework(red)) +
      group(522, 75, 0.82, firework(sea)) +
      skyline +
      ground +
      group(347, 355, 0.7, sail),
  };
  return (
    scenes[key]?.() ??
    ground +
      path("M88 339L149 326H540L469 343Z", shade) +
      (objects[key] ?? "") +
      group(40, 428, 0.77, cactus) +
      group(577, 425, 0.87, cactus)
  );
};

const known = (key: string) => {
  if (!(key in objects) && !SCENES.includes(key))
    throw new Error(`There is no picture called "${key}".`);
};
const sunX = (key: string) => (key === "era-4" ? 302 : 283);

/** One of the 600 by 400 pictures: a chapter id, "overview", or an era. */
export function plate(key: string): string {
  known(key);
  return (
    rect(0, 0, 600, 400, sky) +
    stars(600, 220) +
    dot(sunX(key), 178, 146, sun) +
    group(47, 115, 0.83, cloud) +
    group(385, 76, 1, cloud) +
    group(68, 62, 0.9, gull) +
    (key === "era-4" ? "" : group(218, 16, 0.47, gull, 16)) +
    subject(
      key,
      SEASIDE.includes(key)
        ? group(0, 298, 1, water(600, 102))
        : group(0, 322, 1, wall),
    )
  );
}

export const BANNER = { width: 1600, height: 400, plate: 930 } as const;

/** The wall and the sea of a plate, carried on to both sides of it. */
const longWall =
  rect(0, 0, 1600, 78, stone) +
  rect(0, 0, 1600, 9, light) +
  path("M0 35H1600V78H0ZM211 10H900L870 18H180ZM1530 10H1600V18H1530Z", shade) +
  rect(0, 35, 1600, 7, ink) +
  line("M96 46V78M328 46V78M560 46V78M792 46V78", stone, 4);
const longSea =
  water(1600, 102) +
  path("M0 0H930V34L0 60ZM1530 0H1600V2L1530 4Z", jade) +
  repeat(24, (i) =>
    path(`M${(i * 143) % 890} ${8 + ((i * 17) % 40)}l26 -2l-12 5h-32Z`, sea),
  );

/**
 * A plate with open sky on its left, where a page puts its title. The plate
 * inside is exactly the one that `plate` draws, so a page can lay that picture
 * over this one without a seam (see src/components/Banner.tsx).
 */
export function banner(key: string): string {
  const x = BANNER.plate;
  return (
    rect(0, 0, BANNER.width, BANNER.height, sky) +
    stars(BANNER.width, 220) +
    group(
      0,
      SEASIDE.includes(key) ? 298 : 322,
      1,
      SEASIDE.includes(key) ? longSea : longWall,
    ) +
    group(x, 0, 1, plate(key))
  );
}
