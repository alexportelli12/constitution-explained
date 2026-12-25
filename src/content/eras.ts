import type { Era } from "../models/index.ts";

export const ERAS: readonly Omit<Era, "html">[] = [
  {
    slug: "when-malta-was-ruled-by-others",
    title: "When Malta was ruled by others",
    summary:
      "The Knights, then the British: for centuries, other people made Malta's rules.",
    picture:
      "A limestone fort with battlements beside the sea. A three-masted sailing ship passes in front of it.",
  },
  {
    slug: "the-fight-for-independence",
    title: "The fight for independence",
    summary:
      "Constitutions given and taken away, a war, and a growing wish for self-rule.",
    picture:
      "Sailing boats with white and red sails leave a small harbour town with a tall spire.",
  },
  {
    slug: "a-new-constitution",
    title: "A new constitution",
    summary:
      "On 21 September 1964 Malta became independent, with its own Constitution.",
    picture:
      "A signed constitution with a gold seal and a green quill, standing on a red book.",
  },
  {
    slug: "how-we-became-a-republic",
    title: "How we became a republic",
    summary: "On 13 December 1974 a President took the place of the Queen.",
    picture:
      "Red and green fireworks over Valletta and its harbour, with a small sailing boat on the water.",
  },
  {
    slug: "how-the-constitution-changed-over-time",
    title: "How the Constitution changed over time",
    summary:
      "Parliament keeps repairing it: votes at 16, equal rights, local councils, new courts.",
    picture:
      "A large hourglass beside two books on a limestone wall, half its sand already fallen.",
  },
];
