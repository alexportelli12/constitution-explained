import { component$ } from "@qwik.dev/core";
import { DEFAULT_LEVEL, findChapter, LEVELS, VOICES } from "~/content";
import { Banner } from "./Banner";
import { ArrowRightIcon } from "./svgs";

/** One right, as each of the four reading levels puts it. */
export const Voices = component$(() => (
  <Banner name="chapter-4" alt={findChapter("4")?.picture ?? ""}>
    <div class="voices">
      <h2 class="text-title">The same right, at four ages</h2>
      <fieldset class="mt-7">
        <legend class="sr-only">Choose an age</legend>
        <div class="segments">
          {LEVELS.map(({ id, label }) => (
            <label key={id}>
              <input
                type="radio"
                name="voice"
                value={id}
                checked={id === DEFAULT_LEVEL}
                class="sr-only"
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      <div class="mt-7 grid">
        {LEVELS.map(({ id, audience, path }) => (
          <div key={id} data-voice={id}>
            <p class="text-section leading-[1.25] font-medium tracking-tight text-ink">
              “{VOICES[id]}”
            </p>
            <p class="mt-5">
              <a href={path} class="control bg-transparent">
                Everything for {audience}
                <ArrowRightIcon width={18} height={18} />
              </a>
            </p>
          </div>
        ))}
      </div>
    </div>
  </Banner>
));
