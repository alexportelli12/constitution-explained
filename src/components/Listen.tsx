import { $, component$, useOnDocument, useSignal } from "@qwik.dev/core";
import type { Voice } from "~/models";
import { CloseIcon, PauseIcon, PlayIcon, SpeakerIcon } from "./svgs";

interface ListenProps {
  title: string;
  /** One recording, or one for each reading level. */
  voices: readonly Voice[];
  /** A picture in /art/, without the extension. */
  picture: string;
  compact?: boolean;
}

const clock = (seconds: number): string =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

/** The recording for the level that is chosen on the page now. */
const pick = (voices: readonly Voice[]): Voice | undefined => {
  const level = document.querySelector<HTMLInputElement>(
    "input[name=level]:checked",
  )?.value;
  return voices.find((voice) => voice.level === level) ?? voices[0];
};

/**
 * A button that reads the text aloud, and a small player at the bottom of the
 * screen while it does. Nothing is downloaded before the first click. Without a
 * recording that matches the text there is no button (see scripts/voices.ts).
 */
export const Listen = component$<ListenProps>(
  ({ title, voices, picture, compact }) => {
    const audio = useSignal<HTMLAudioElement>();
    const panel = useSignal<HTMLElement>();
    const playing = useSignal(false);
    const failed = useSignal(false);
    const at = useSignal(0);
    const length = useSignal(voices[0]?.seconds ?? 0);

    const load = $(async (player: HTMLAudioElement, start: boolean) => {
      const voice = pick(voices);
      if (!voice) return;
      if (player.getAttribute("src") !== voice.src) {
        player.src = voice.src;
        at.value = 0;
        length.value = voice.seconds;
      }
      failed.value = false;
      panel.value?.showPopover();
      if (!start) return;
      for (const other of document.querySelectorAll("audio")) {
        if (other !== player) other.pause();
      }
      if ("mediaSession" in navigator) {
        navigator.mediaSession.metadata = new MediaMetadata({
          title,
          artist: "Constitution of Malta, explained",
        });
      }
      try {
        await player.play();
      } catch (error) {
        // Reason: a pause before the sound begins also ends up here.
        failed.value = !(
          error instanceof DOMException && error.name === "AbortError"
        );
      }
    });

    const toggle = $(async () => {
      const player = audio.value;
      if (!player) return;
      if (player.paused) await load(player, true);
      else player.pause();
    });

    useOnDocument(
      "change",
      $(async ({ target }: Event) => {
        const player = audio.value;
        if (
          player?.src &&
          panel.value?.matches(":popover-open") &&
          target instanceof HTMLInputElement &&
          target.name === "level"
        ) {
          await load(player, !player.paused);
        }
      }),
    );

    if (!voices.length) return null;
    return (
      <div class="no-print">
        <button
          type="button"
          class={["control", playing.value && "speaking"]}
          onClick$={toggle}
        >
          {playing.value ? (
            <PauseIcon width={18} height={18} />
          ) : (
            <SpeakerIcon width={18} height={18} />
          )}
          <span class={compact && "max-sm:sr-only"}>
            {playing.value ? "Pause" : "Listen"}
          </span>
        </button>
        <audio
          ref={audio}
          preload="none"
          onPlay$={() => {
            playing.value = true;
          }}
          onPause$={(_, player) => {
            playing.value = false;
            // Another text on the page has started, and it has its own player.
            const all = [...document.querySelectorAll("audio")];
            if (all.some((other) => other !== player && !other.paused)) {
              panel.value?.hidePopover();
            }
          }}
          onTimeUpdate$={(_, player) => {
            at.value = player.currentTime;
          }}
          onError$={() => {
            failed.value = true;
          }}
        />
        {/* Reason: a popover stands above everything, also when the button is
            inside a bar that would hold a fixed element back. */}
        <section
          ref={panel}
          popover="manual"
          class="player"
          aria-label={`Listening to ${title}`}
        >
          <img
            src={`/art/${picture}.svg`}
            alt=""
            width={72}
            height={48}
            loading="lazy"
            class="rounded-lg max-sm:hidden"
          />
          <button
            type="button"
            class="control control-main player-button"
            aria-label={playing.value ? "Pause" : "Play"}
            onClick$={toggle}
          >
            {playing.value ? <PauseIcon /> : <PlayIcon />}
          </button>
          <div class="min-w-0 flex-1">
            <p class="flex items-baseline justify-between gap-4 leading-snug">
              <strong class="truncate">{title}</strong>
              <span class="label shrink-0">
                {clock(at.value)} / {clock(length.value)}
              </span>
            </p>
            <input
              type="range"
              min={0}
              max={length.value}
              step={1}
              value={at.value}
              aria-label="Place in the recording"
              aria-valuetext={`${clock(at.value)} of ${clock(length.value)}`}
              onInput$={(_, input) => {
                if (audio.value) audio.value.currentTime = +input.value;
              }}
              class="block h-5 w-full"
            />
            <p class="label" role="status">
              {failed.value
                ? "The recording could not be played. Check your connection."
                : "Read by a computer voice"}
            </p>
          </div>
          <button
            type="button"
            class="icon-control"
            aria-label="Close the player"
            onClick$={() => {
              audio.value?.pause();
              panel.value?.hidePopover();
            }}
          >
            <CloseIcon />
          </button>
        </section>
      </div>
    );
  },
);
