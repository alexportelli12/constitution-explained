import { $, component$ } from "@qwik.dev/core";
import { DEFAULT_LEVEL, LEVELS } from "~/content";
import { LEVEL_SCRIPT } from "~/lib";

/**
 * Chooses which of the four explanations shows. The choice is made by the radio
 * buttons and CSS; the script only remembers it.
 */
export const LevelSwitch = component$<{ label?: string }>(({ label }) => {
  const remember = $((_: Event, input: HTMLInputElement) => {
    const url = new URL(location.href);
    url.searchParams.set("level", input.value);
    history.replaceState(history.state, "", url);
    try {
      localStorage.setItem("level", input.value);
    } catch {
      // Reason: storage can be switched off; the address still keeps the choice.
    }
  });
  return (
    <fieldset class="no-print">
      <legend class={label ? "mb-2.5 font-medium text-ink" : "sr-only"}>
        {label ?? "Reading level"}
      </legend>
      <div class="segments">
        {LEVELS.map((level) => (
          <label key={level.id}>
            <input
              type="radio"
              name="level"
              value={level.id}
              checked={level.id === DEFAULT_LEVEL}
              onChange$={remember}
              class="sr-only"
            />
            {level.label}
          </label>
        ))}
      </div>
      <script dangerouslySetInnerHTML={LEVEL_SCRIPT} />
    </fieldset>
  );
});
