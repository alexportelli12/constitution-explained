import { component$ } from "@qwik.dev/core";
import {
  DocumentHeadTags,
  RouterOutlet,
  useQwikRouter,
} from "@qwik.dev/router";
import { SPECULATION_RULES, THEME_SCRIPT, TRAVEL_SCRIPT } from "~/lib";
import "./global.css";

export default component$(() => {
  useQwikRouter();
  return (
    <>
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script dangerouslySetInnerHTML={THEME_SCRIPT} />
        <script dangerouslySetInnerHTML={TRAVEL_SCRIPT} />
        <DocumentHeadTags />
        <link
          rel="preload"
          href="/fonts/mona-sans-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.webmanifest" />
        <meta
          name="theme-color"
          content="#ffffff"
          media="(prefers-color-scheme: light)"
        />
        <meta
          name="theme-color"
          content="#0a1d2e"
          media="(prefers-color-scheme: dark)"
        />
        <script
          type="speculationrules"
          dangerouslySetInnerHTML={SPECULATION_RULES}
        />
      </head>
      <body>
        <RouterOutlet />
      </body>
    </>
  );
});
