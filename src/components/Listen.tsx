import { $, component$, useOnWindow, useSignal } from "@qwik.dev/core";
import { SpeakerIcon, StopIcon } from "./svgs";

/** Reads the visible text of an element aloud, with the voice of the device. */
export const Listen = component$<{ target: string; compact?: boolean }>(
  ({ target, compact }) => {
    const state = useSignal<"idle" | "speaking" | "unavailable">("idle");

    const toggle = $(() => {
      if (!("speechSynthesis" in window)) {
        state.value = "unavailable";
        return;
      }
      speechSynthesis.cancel();
      if (state.value === "speaking") {
        state.value = "idle";
        return;
      }
      const text = document.getElementById(target)?.innerText ?? "";
      // Reason: some browsers stop after about 15 seconds, so speak in sentences.
      const sentences =
        text.match(/[^.!?\n]+[.!?]*/g)?.filter((s) => s.trim()) ?? [];
      sentences.forEach((sentence, i) => {
        const speech = new SpeechSynthesisUtterance(sentence.trim());
        speech.lang = "en-GB";
        speech.rate = 0.95;
        if (i === sentences.length - 1) {
          speech.onend = () => {
            state.value = "idle";
          };
        }
        speechSynthesis.speak(speech);
      });
      state.value = "speaking";
    });

    useOnWindow(
      "pagehide",
      $(() => {
        if ("speechSynthesis" in window) speechSynthesis.cancel();
      }),
    );

    return (
      <div class="no-print">
        <button
          type="button"
          class={["control", state.value === "speaking" && "speaking"]}
          onClick$={toggle}
        >
          {state.value === "speaking" ? (
            <StopIcon width={18} height={18} />
          ) : (
            <SpeakerIcon width={18} height={18} />
          )}
          <span class={compact && "max-sm:sr-only"}>
            {state.value === "speaking" ? "Stop" : "Listen"}
          </span>
        </button>
        <p role="status" class="label">
          {state.value === "unavailable" && "This browser cannot read aloud."}
        </p>
      </div>
    );
  },
);
