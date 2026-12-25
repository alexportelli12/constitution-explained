/** Valletta from the water: the shapes every picture on the site is made of. */
export const ink = "#102f47",
  blue = "#166595",
  sea = "#087e83",
  jade = "#12b3ac",
  gold = "#ffbc37",
  red = "#df4033",
  sun = "#ffca48",
  light = "#fff8df",
  stone = "#ffe4a8",
  shade = "#ee9c58",
  sky = "#dbf5f4";
export const repeat = (n: number, draw: (i: number) => string): string =>
  Array.from({ length: n }, (_, i) => draw(i)).join("");
export const rect = (
  x: number,
  y: number,
  w: number,
  h: number,
  c: string,
): string => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
/** A window: like a rect, but it lights up at night. */
export const lamp = (
  x: number,
  y: number,
  w: number,
  h: number,
  c: string,
): string =>
  `<rect class="lamp" x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
export const path = (d: string, c: string): string =>
  `<path d="${d}" fill="${c}"/>`;
export const line = (d: string, c: string = ink, w = 3): string =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
export const dot = (cx: number, cy: number, r: number, c: string): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}"/>`;
export const group = (
  x: number,
  y: number,
  s: number,
  body: string,
  angle = 0,
): string =>
  `<g transform="translate(${x} ${y}) scale(${s}) rotate(${angle})">${body}</g>`;
export const svg = (w: number, h: number, body: string): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`;
export const gull = path("M0 6Q14 2 24 11Q28 0 46 0Q31 5 25 17Q12 8 0 6", ink);
export const cloud = path(
  "M0 35Q0 24 24 24Q35 6 57 17C68 -8 109 -6 118 19Q136 12 147 28Q170 25 177 35Z",
  "#fff",
);
export const balcony = (c: string): string =>
  rect(5, 35, 48, 9, shade) +
  path("M0 5H43L53 0V36L43 41H0Z", c) +
  path("M43 5L53 0V36L43 41Z", ink) +
  rect(-3, 1, 49, 5, c) +
  rect(-2, 36, 47, 5, ink) +
  repeat(
    4,
    (i) =>
      (i % 3 ? lamp : rect)(3 + 10 * i, 9, 7, 14, stone) +
      rect(3 + 10 * i, 26, 7, 7, ink),
  ) +
  rect(46, 8, 4, 13, c);
export function house(
  x: number,
  y: number,
  w: number,
  h: number,
  c: string = stone,
  accent: string = sea,
  large = false,
): string {
  const n = Math.max(2, Math.floor(w / 20));
  return group(
    x,
    y,
    1,
    rect(0, 0, w, h, c) +
      rect(w * 0.75, 0, w * 0.25, h, shade) +
      rect(-2, -4, w + 4, 6, c) +
      rect(0, 2, w, 3, shade) +
      repeat(Math.floor(h / 33), (j) =>
        repeat(n, (i) =>
          large && j < Math.ceil(((w / 81) * 42) / 33) && i < n * 0.75
            ? ""
            : (Math.round(x + i * 3 + j * 7) % 3 ? rect : lamp)(
                7 + (i * (w - 10)) / n,
                13 + j * 33,
                7,
                15,
                i === n - 1 ? ink : accent,
              ) + rect(5 + (i * (w - 10)) / n, 28 + j * 33, 11, 2, shade),
        ),
      ) +
      (large ? group(3, 10, w / 81, balcony(accent)) : ""),
  );
}
export const dome =
  path("M-62 0V-22Q-60 -67 -9 -82V-91H9V-82Q60 -67 62 -22V0Z", stone) +
  path("M-5 -81Q16 -67 16 0H63V-22Q60 -67 8 -82Z", shade) +
  rect(-9, -100, 18, 21, light) +
  rect(2, -100, 7, 21, shade) +
  rect(-12, -102, 24, 5, red) +
  path("M-10 -102Q-10 -118 0 -118Q10 -118 10 -102", shade) +
  line("M0 -117V-132M-5 -127H5", ink, 2) +
  line(
    "M-9 -81Q-53 -55 -51 -4M-4 -80Q-29 -48 -27 -4M3 -80Q40 -53 39 -4M9 -80Q57 -48 55 -4",
    light,
    4,
  ) +
  rect(-66, -6, 132, 7, light) +
  rect(-64, 1, 128, 64, shade) +
  rect(-64, 1, 76, 64, stone) +
  rect(-66, 2, 132, 5, red) +
  repeat(7, (i) =>
    group(-55 + i * 17, 21, 1, path("M0 20V0A5 5 0 0 1 10 0V20", ink)),
  ) +
  rect(-69, 44, 138, 7, light);
export const spire =
  path("M0 0L21 -153L42 0Z", stone) +
  path("M21 -153L42 0H20Z", shade) +
  rect(-3, 0, 48, 6, light) +
  rect(0, 6, 42, 110, stone) +
  rect(24, 6, 18, 110, shade) +
  path("M6 48V24L12 12L18 24V48M28 48V24L33 13L38 24V48", ink) +
  rect(-2, 50, 46, 5, light) +
  dot(13, 71, 9, ink) +
  dot(13, 71, 6, light) +
  line("M13 67V71L16 73", ink, 1.8);
export const luzzu =
  path(
    "M-7 130Q137 111 327 130L307 136L361 141L219 147L238 152L68 147L113 142Z",
    sea,
  ) +
  path("M0 37Q153 93 316 19L292 70Q270 113 234 132H61Q22 105 0 37Z", ink) +
  path("M80 62L111 29H196L218 55Z", shade) +
  rect(110, 24, 76, 23, light) +
  rect(119, 28, 21, 15, blue) +
  rect(147, 28, 21, 15, blue) +
  rect(105, 20, 86, 6, red) +
  line("M54 58L43 10M262 41L268 0", ink, 5) +
  line("M44 13Q126 69 268 5", ink, 2) +
  path("M1 40L14 76Q154 148 285 74L314 22Q164 98 1 40", blue) +
  path("M0 37Q154 90 316 17L313 34Q155 104 3 48Z", gold) +
  path("M0 33Q154 86 322 9L318 21Q165 96 1 42Z", red) +
  path("M15 74Q143 133 287 72L277 89Q137 147 25 90Z", jade) +
  path("M29 94Q132 144 274 93L244 125L65 128Z", red) +
  path("M300 24L320 -7L333 -9L322 19Q305 91 234 132H217Q277 99 300 24Z", gold) +
  path("M321 -10L333 -12L331 2L312 7Z", red) +
  line("M3 32L-5 17", gold, 9) +
  path("M220 74Q246 45 279 56Q260 88 220 74Z", light) +
  dot(253, 65, 11, ink) +
  dot(256, 61, 3, light) +
  line("M222 63Q245 42 277 47", ink, 4) +
  line("M38 61L72 72M80 75L120 80", light, 3);
export function pad(
  x: number,
  y: number,
  s: number,
  a: number,
  c: string,
): string {
  return group(
    x,
    y,
    s,
    path("M0 0C-37 -11 -47 -84 -7 -92C35 -102 43 -22 0 0", c) +
      repeat(5, (i) =>
        line(`M${(i % 2) * 20 - 12} ${-24 - 11 * i}l3 -4`, jade, 3),
      ) +
      path("M-9 -84Q-20 -111 -8 -113Q5 -115 2 -83", red),
    a,
  );
}
export const cactus =
  pad(-38, -60, 0.88, -45, sea) +
  pad(0, -62, 1.25, 9, sea) +
  pad(50, -34, 0.84, 30, sea) +
  pad(0, 10, 1.32, -22, ink) +
  pad(22, 21, 1.1, 29, ink) +
  pad(-52, 12, 0.87, -55, ink);
/** Spreads things over an area evenly but not in rows (the "R2" sequence). */
const scatter = (i: number, w: number, h: number): [number, number] => [
  Math.round(((i * 0.7548777) % 1) * w),
  4 + Math.round(((i * 0.5698403) % 1) * (h - 6)),
];
const glint = (i: number, w: number, h: number): string =>
  group(
    ...scatter(i, w, h),
    1,
    path(
      `M0 0l${18 + (i % 9) * 8} -2l-12 5h-32Z`,
      [sea, jade, "#67d9c9", light][i % 4] ?? sea,
    ),
  );
export const water = (w: number, h: number): string =>
  rect(0, 0, w, h, jade) +
  path(`M0 34L${w} 4V${h}H0Z`, "#0da6aa") +
  repeat(Math.floor(w / 7), (i) => glint(i + 1, w, h));
export const sail =
  path("M0 0H82L69 11H11Z", ink) +
  path("M5 -5L50 -93V-5Z", light) +
  path("M54 -79L74 -6H54Z", red) +
  line("M51 0V-96", ink, 2);

/** The walled city, 960 wide, standing on a waterline at y = 468. */
const city =
  group(184, 307, 0.73, spire) +
  group(529, 275, 1.22, dome) +
  group(343, 245, 1.06, spire) +
  repeat(18, (i) =>
    house(
      124 + i * 48,
      365 -
        Math.round(Math.sin((i / 17) * Math.PI) * 88) -
        i * 2 +
        (i % 4) * 10,
      50,
      151,
      i % 2 ? stone : light,
      shade,
    ),
  ) +
  repeat(13, (i) =>
    house(
      150 + i * 64,
      389 - i * 7 - (i % 3) * 17,
      66,
      165,
      i % 2 ? stone : light,
      i % 3 ? sea : red,
      true,
    ),
  ) +
  house(755, 200, 119, 255, stone, sea, true) +
  house(871, 158, 113, 300, light, red, true) +
  path("M70 425L318 377H535L647 399L761 342H985V504H50Z", shade) +
  path(
    "M70 425L318 377L299 490H39ZM535 377L647 399L685 484H550ZM761 342H985V493H719Z",
    stone,
  ) +
  line("M69 423L318 375H535L647 397L761 340H985", light, 9) +
  repeat(8, (i) => rect(331 + 25 * i, 392, 9, 15, ink)) +
  repeat(6, (i) =>
    group(764 + 37 * i, 403, 1, path("M0 76V0A13 13 0 0 1 26 0V76", ink)),
  );

/** The far shore: a low town and its watchtower, seen across the water. */
const farShore =
  group(150, 344, 0.62, spire) +
  repeat(9, (i) =>
    house(
      14 + i * 42,
      412 - ([0, 14, 6, 26, 34, 20, 30, 12, 2][i] ?? 0),
      44,
      90,
      i % 2 ? stone : light,
      i % 3 ? shade : sea,
    ),
  ) +
  path("M-20 446L60 432H330L420 448L452 480H-20Z", shade) +
  path("M-20 446L60 432L52 480H-20ZM330 432L420 448L452 480H342Z", stone) +
  line("M-20 445L60 431H330L420 447", light, 7) +
  repeat(7, (i) => rect(100 + 30 * i, 446, 7, 11, ink));

export const PANORAMA = { width: 1640, height: 620 } as const;

export const stars = (w: number, h: number): string =>
  repeat(Math.round(w / 24), (i) =>
    dot(...scatter(i + 1, w, h), 1 + (i % 3) * 0.5, light),
  ).replaceAll("<circle", '<circle class="star"');

/** Half of the glints on the sea; the page moves the halves past each other. */
const glints = (half: 0 | 1): string =>
  repeat(126, (i) => glint(i * 2 + half + 1, PANORAMA.width, 144));

interface Layer {
  /** Left, top, width and height on the panorama. */
  box: readonly [number, number, number, number];
  draw: () => string;
}

/**
 * The home picture in parts, so that the page can move them against each
 * other. Later parts stand in front. Each is cut to its own box, because a
 * moving picture costs memory for its whole area.
 */
export const LAYERS: Readonly<Record<string, Layer>> = {
  stars: {
    box: [0, 0, 1640, 330],
    draw: () => stars(PANORAMA.width, 300),
  },
  sun: { box: [1077, 67, 276, 276], draw: () => dot(1215, 205, 138, sun) },
  clouds: {
    box: [530, 110, 1080, 140],
    draw: () => group(540, 196, 1, cloud) + group(1392, 119, 1.32, cloud),
  },
  gulls: {
    box: [820, 60, 150, 70],
    draw: () =>
      group(836, 108, 0.97, gull, -9) + group(905, 72, 0.64, gull, 12),
  },
  far: { box: [0, 230, 460, 250], draw: () => farShore },
  city: { box: [715, 60, 925, 420], draw: () => group(680, 0, 1, city) },
  sea: {
    box: [0, 468, 1640, 152],
    draw: () =>
      path("M0 468H1640V620H0Z", jade) +
      path("M0 502L1640 472V620H0Z", "#0da6aa"),
  },
  glints: {
    box: [0, 468, 1640, 152],
    draw: () => group(0, 468, 1, glints(0)),
  },
  glimmer: {
    box: [0, 468, 1640, 152],
    draw: () => group(0, 468, 1, glints(1)),
  },
  sails: {
    box: [225, 395, 430, 120],
    draw: () =>
      group(500, 478, 0.8, sail) +
      group(604, 492, 0.48, sail) +
      group(236, 500, 0.62, sail),
  },
  luzzu: {
    box: [885, 420, 420, 184],
    draw: () => group(905, 440, 1.08, luzzu),
  },
  pears: {
    box: [1330, 350, 310, 270],
    draw: () => group(1603, 640, 1.34, cactus) + group(1460, 640, 0.67, cactus),
  },
  bush: { box: [0, 440, 140, 180], draw: () => group(20, 650, 0.95, cactus) },
};

/** The whole harbour as one still picture, for cards and the footer. */
export const panorama = (): string =>
  rect(0, 0, PANORAMA.width, PANORAMA.height, sky) +
  Object.values(LAYERS)
    .map(({ draw }) => draw())
    .join("");

/** For wrong addresses: one boat, a long way out. */
export const openSea = (): string =>
  rect(0, 0, 600, 400, sky) +
  stars(600, 180) +
  dot(300, 190, 118, sun) +
  group(64, 96, 0.83, cloud) +
  group(408, 70, 0.9, cloud) +
  group(120, 60, 0.8, gull) +
  group(0, 250, 1, water(600, 150)) +
  group(168, 204, 0.82, luzzu);
