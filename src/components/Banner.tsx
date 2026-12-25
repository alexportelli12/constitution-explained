import { component$, Slot } from "@qwik.dev/core";

interface BannerProps {
  /** A picture that also has a "-wide" version, with open sky on its left. */
  name: string;
  alt: string;
  /** At the top of the page: it goes under the header and loads at once. */
  top?: boolean;
  /** The chapter whose picture travels here from the card that led here. */
  travels?: string;
  class?: string;
}

/** A wide sky with a picture on its right and words on its left. */
export const Banner = component$<BannerProps>((props) => (
  <div
    id={props.top ? "banner" : undefined}
    class={["banner", props.top && "banner-top", props.class]}
  >
    <div class="banner-text wrap pt-6 pb-8 lg:pt-10 lg:pb-[max(7rem,8vw)]">
      <Slot />
    </div>
    <picture>
      <source
        media="(width >= 40rem)"
        srcset={`/art/${props.name}-wide.svg`}
        width={1600}
        height={400}
      />
      <img
        src={`/art/${props.name}.svg`}
        alt={props.alt}
        width={600}
        height={400}
        class="banner-picture"
        loading={props.top ? "eager" : "lazy"}
        fetchPriority={props.top ? "high" : undefined}
      />
    </picture>
    {props.travels && (
      // Reason: only the part that was on the card may travel. This is that
      // part, laid exactly over the same drawing in the wide picture.
      <img
        src={`/art/${props.name}.svg`}
        alt=""
        width={600}
        height={400}
        class="banner-plate travels"
        data-travels={props.travels}
        decoding="sync"
      />
    )}
  </div>
));
