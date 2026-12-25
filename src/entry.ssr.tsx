import { createRenderer } from "@qwik.dev/router";
import Root from "./root";

export default createRenderer((opts) => ({
  jsx: <Root />,
  options: {
    ...opts,
    // Reason: links here load whole pages, so the code of other parts of the
    // page is never needed. Only the click handlers are fetched ahead.
    preloader: { maxIdlePreloads: 0 },
    containerAttributes: { ...opts.containerAttributes, lang: "en-MT" },
  },
}));
