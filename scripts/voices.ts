/** The recordings in `content/voice/`, and the text each one was made from. */
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

export const VOICE_DIR = path.resolve(import.meta.dirname, "../content/voice");
const LIST = path.join(VOICE_DIR, "voices.json");

type Voices = Record<string, { hash: string; seconds: number }>;

export const hashOf = (text: string): string =>
  createHash("sha256").update(text).digest("hex").slice(0, 10);

export const readVoices = (): Voices =>
  fs.existsSync(LIST)
    ? (JSON.parse(fs.readFileSync(LIST, "utf8")) as Voices)
    : {};

export const writeVoices = (voices: Voices): void => {
  const sorted = Object.entries(voices).sort(([a], [b]) =>
    a.localeCompare(b, "en", { numeric: true }),
  );
  fs.writeFileSync(
    LIST,
    `${JSON.stringify(Object.fromEntries(sorted), null, 2)}\n`,
  );
};
