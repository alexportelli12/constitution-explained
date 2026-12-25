import { component$ } from "@qwik.dev/core";

interface PictureProps {
  name: string;
  alt: string;
  class?: string;
  /** The first picture on the page: load it at once. */
  first?: boolean;
}

export const Picture = component$<PictureProps>((props) => (
  <img
    src={`/art/${props.name}.svg`}
    alt={props.alt}
    width={600}
    height={400}
    class={["frame", props.class]}
    loading={props.first ? "eager" : "lazy"}
    decoding={props.first ? "sync" : "async"}
    fetchPriority={props.first ? "high" : undefined}
  />
));
