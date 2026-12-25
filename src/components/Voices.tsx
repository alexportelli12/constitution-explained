import { component$ } from "@qwik.dev/core";
import { findChapter, LEVELS, VOICES } from "~/content";
import { Banner } from "./Banner";

/** One right, as each of the four reading levels puts it. */
export const Voices = component$(() => (
  <Banner name="chapter-4" alt={findChapter("4")?.picture ?? ""}>
    <h2 class="text-title">One right, at four ages</h2>
    <ul class="mt-7">
      {LEVELS.map(({ id, label, path, audience }) => (
        <li key={id}>
          <a
            href={path}
            aria-label={`${label}: ${VOICES[id]}. Read everything for ${audience}`}
            class="voice plain-link grid grid-cols-[4rem_1fr] items-baseline gap-x-3 line row py-3.5"
          >
            <span class="label">{label}</span>
            <strong
              data-voice={id}
              class="text-[1.1875rem] leading-snug font-medium tracking-tight"
            >
              “{VOICES[id]}”
            </strong>
          </a>
        </li>
      ))}
    </ul>
  </Banner>
));
