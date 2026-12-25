import type { Level, LevelId } from "../models/index.ts";

export const LEVELS: readonly Level[] = [
  {
    id: "5-year-old",
    label: "Age 5",
    audience: "5-year-olds",
    path: "/for/5-year-olds/",
  },
  {
    id: "10-year-old",
    label: "Age 10",
    audience: "10-year-olds",
    path: "/for/10-year-olds/",
  },
  {
    id: "15-year-old",
    label: "Age 15",
    audience: "15-year-olds",
    path: "/for/15-year-olds/",
  },
  { id: "citizen", label: "Adult", audience: "adults", path: "/for/adults/" },
];

export const DEFAULT_LEVEL: LevelId = "citizen";
