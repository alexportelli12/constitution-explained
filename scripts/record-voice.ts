/**
 * Records the texts that people can listen to. Run it by hand after changing
 * them; the recordings are kept in the repository, so a build needs no key.
 *
 *     OPENROUTER_API_KEY=… npm run voice            only what is new or changed
 *     OPENROUTER_API_KEY=… npm run voice -- article-41   that one again
 *     npm run voice -- --dry                             what it would cost
 *
 * It needs `ffmpeg`, and it pays OpenRouter for each recording.
 */
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { setTimeout as wait } from "node:timers/promises";
import type { SiteContent } from "../src/models/index.ts";
import { readings, type Reading } from "./spoken.ts";
import { hashOf, readVoices, VOICE_DIR, writeVoices } from "./voices.ts";

const MODEL = "google/gemini-3.8-flash-tts";
const VOICE = "Algieba";
const MANNER =
  "Read this like a kind, experienced storyteller reading to a family by the fire: warm, unhurried, gently expressive, with a small pause after each heading. Neutral British English. Never theatrical or sing-song. Pronounce Maltese words and names in Maltese.";
/** Dollars for each spoken minute: 25 tokens a second at $9 a million. */
const PER_MINUTE = 0.0135;
const CHARACTERS_PER_SECOND = 14;
const AT_ONCE = 4;
/** Kilobits a second: small enough for a phone, and it makes length simple. */
const BITRATE = 48;

const root = path.resolve(import.meta.dirname, "..");
const content = JSON.parse(
  fs.readFileSync(path.join(root, "src/generated/content.json"), "utf8"),
) as SiteContent;

const only = process.argv.slice(2).filter((arg) => !arg.startsWith("--"));
const voices = readVoices();
const all = readings(content);
const wanted = all.filter(({ id, text }) =>
  only.length ? only.includes(id) : voices[id]?.hash !== hashOf(text),
);
const characters = wanted.reduce((sum, { text }) => sum + text.length, 0);
const cost = (characters / CHARACTERS_PER_SECOND / 60) * PER_MINUTE;
console.log(
  `voice: ${wanted.length} of ${all.length} to record, ${characters} characters, about $${cost.toFixed(2)}`,
);
if (process.argv.includes("--dry")) process.exit();

const key = process.env.OPENROUTER_API_KEY;
if (!key) throw new Error("Set OPENROUTER_API_KEY first.");

const speak = async (text: string): Promise<Uint8Array> => {
  const response = await fetch("https://openrouter.ai/api/v1/audio/speech", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: MODEL,
      voice: VOICE,
      input: text,
      instructions: MANNER,
      response_format: "wav",
    }),
  });
  // Too many recordings at the same time for the balance or for the service.
  if (response.status === 402 || response.status === 429) await wait(20_000);
  if (!response.ok) {
    throw new Error(`${response.status}: ${await response.text()}`);
  }
  return new Uint8Array(await response.arrayBuffer());
};

/** An MP3 with the same loudness as all the others and no silence before it. */
const finish = (wav: Uint8Array): Promise<Buffer> =>
  new Promise((resolve, reject) => {
    const filters =
      "silenceremove=start_periods=1:start_threshold=-50dB,loudnorm=I=-17:TP=-1.5:LRA=11";
    const ffmpeg = spawn("ffmpeg", [
      ..."-v error -i pipe:0 -af".split(" "),
      filters,
      ...`-ar 24000 -ac 1 -b:a ${BITRATE}k -map_metadata -1`.split(" "),
      ..."-write_xing 0 -id3v2_version 0 -f mp3 pipe:1".split(" "),
    ]);
    const out: Buffer[] = [];
    let problem = "";
    ffmpeg.stdout.on("data", (chunk: Buffer) => out.push(chunk));
    ffmpeg.stderr.on("data", (chunk: Buffer) => (problem += chunk.toString()));
    ffmpeg.on("error", reject);
    ffmpeg.on("close", (code) =>
      code === 0 ? resolve(Buffer.concat(out)) : reject(new Error(problem)),
    );
    ffmpeg.stdin.on("error", reject);
    ffmpeg.stdin.end(wav);
  });

const record = async ({ id, text }: Reading): Promise<void> => {
  const mp3 = await finish(await speak(text));
  const seconds = mp3.length / (BITRATE * 125);
  // Reason: a voice model sometimes stops early or talks on, and then the pace
  // is impossible for a person.
  const pace = text.length / seconds;
  if (pace < 8 || pace > 19) {
    throw new Error(`${text.length} characters in ${seconds.toFixed(0)} s`);
  }
  fs.writeFileSync(path.join(VOICE_DIR, `${id}.mp3`), mp3);
  voices[id] = { hash: hashOf(text), seconds: Math.round(seconds) };
  writeVoices(voices);
};

fs.mkdirSync(VOICE_DIR, { recursive: true });
const queue = [...wanted];
const failed: string[] = [];
const worker = async () => {
  for (let next = queue.shift(); next; next = queue.shift()) {
    for (let attempt = 1; ; attempt++) {
      try {
        await record(next);
        break;
      } catch (error) {
        console.error(`${next.id}, attempt ${attempt}: ${String(error)}`);
        if (attempt === 5) {
          failed.push(next.id);
          break;
        }
      }
    }
  }
};
await Promise.all(Array.from({ length: AT_ONCE }, worker));

console.log(`voice: ${wanted.length - failed.length} recorded`);
const ids = new Set(all.map(({ id }) => id));
const unused = Object.keys(voices).filter((id) => !ids.has(id));
if (unused.length) console.log(`No longer needed: ${unused.join(", ")}`);
if (failed.length) throw new Error(`Not recorded: ${failed.join(", ")}`);
