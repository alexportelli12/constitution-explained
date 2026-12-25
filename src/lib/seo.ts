import type { DocumentHeadValue } from "@qwik.dev/router";
import type { Card } from "../content/cards.ts";
import { SITE } from "../content/site.ts";

export type JsonLd = Record<string, unknown>;

export interface Crumb {
  name: string;
  /** Shown instead of the name on narrow screens. */
  short?: string;
  path: string;
}

export interface PageSeo {
  path: string;
  title: string;
  description: string;
  /** The picture that appears when somebody shares the page. */
  social: Pick<Card, "name" | "alt">;
  /** Most specific schema.org description of the page; the rest is added here. */
  page?: JsonLd;
  crumbs?: readonly Crumb[];
  /** Path of the Markdown copy of this page. */
  markdown?: string;
  /** The page is mostly legal text, so its font is fetched early. */
  law?: boolean;
  /** The page opens with a picture that can travel here from a card. */
  banner?: boolean;
}

export const absolute = (path: string): string => `${SITE.origin}${path}`;

const websiteId = `${SITE.origin}/#website`;
export const constitutionId = `${SITE.origin}/#constitution`;

const author = {
  "@type": "Person",
  name: SITE.author.name,
  url: SITE.author.url,
};

/** The law itself: published by the State, not by this site. */
export const constitution: JsonLd = {
  "@type": "Legislation",
  "@id": constitutionId,
  name: "Constitution of Malta",
  legislationIdentifier: "CONST",
  legislationJurisdiction: { "@type": "Country", name: "Malta" },
  legislationDate: "1964-09-21",
  inLanguage: "en",
  url: SITE.official,
};

export const breadcrumbs = (crumbs: readonly Crumb[]): JsonLd => ({
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((crumb, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: crumb.name,
    item: absolute(crumb.path),
  })),
});

/**
 * Reason: the browser may otherwise show the page before it has read as far as
 * the picture, and then the picture has nowhere to travel to.
 */
const waitForBanner = { rel: "expect", href: "#banner", blocking: "render" };

export const graph = (seo: PageSeo): JsonLd => {
  const url = absolute(seo.path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: SITE.name,
        alternateName: SITE.shortName,
        url: `${SITE.origin}/`,
        inLanguage: "en-MT",
        author,
      },
      {
        "@type": "WebPage",
        "@id": url,
        url,
        name: seo.title,
        description: seo.description,
        inLanguage: "en-MT",
        dateModified: SITE.updated,
        isPartOf: { "@id": websiteId },
        about: { "@id": constitutionId },
        isAccessibleForFree: true,
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: absolute(`/social/${seo.social.name}.png`),
          width: 1200,
          height: 630,
        },
        ...seo.page,
      },
      constitution,
      ...(seo.crumbs ? [breadcrumbs(seo.crumbs)] : []),
    ],
  };
};

export const pageHead = (seo: PageSeo): DocumentHeadValue => {
  const url = absolute(seo.path);
  const image = absolute(`/social/${seo.social.name}.png`);
  return {
    title: seo.title,
    meta: [
      { name: "description", content: seo.description },
      {
        name: "robots",
        content: "index, follow, max-image-preview:large",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: SITE.name },
      { property: "og:locale", content: "en_MT" },
      { property: "og:url", content: url },
      { property: "og:title", content: seo.title },
      { property: "og:description", content: seo.description },
      { property: "og:image", content: image },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: seo.social.alt },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: url },
      ...(seo.law
        ? [
            {
              rel: "preload",
              href: "/fonts/source-serif-4-latin.woff2",
              as: "font" as const,
              type: "font/woff2",
              crossOrigin: "anonymous" as const,
            },
          ]
        : []),
      ...(seo.banner ? [waitForBanner] : []),
      ...(seo.markdown
        ? [{ rel: "alternate", type: "text/markdown", href: seo.markdown }]
        : []),
    ],
    scripts: [
      {
        type: "application/ld+json",
        // Reason: "<" inside the data must not be able to close the script tag.
        dangerouslySetInnerHTML: JSON.stringify(graph(seo)).replaceAll(
          "<",
          "\\u003c",
        ),
      },
    ],
  };
};

/** Cuts at a word, for descriptions built from longer text. */
export const shorten = (text: string, limit = 158): string => {
  if (text.length <= limit) return text;
  const cut = text.slice(0, limit - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.]$/, "")}…`;
};
