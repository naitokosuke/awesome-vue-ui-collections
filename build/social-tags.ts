import type { Plugin } from "vite-plus";
import { SITE_NAME, SITE_URL, type SocialCard } from "../src/social.ts";

const escape = (text: string) =>
  text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

/**
 * The page's HTML with its preview's tags: its <title> and description, then Open Graph and X
 * tags that replace any already there (the example routes are copies of the examples page).
 */
export function withSocialTags(html: string, card: SocialCard) {
  const meta = (attribute: "name" | "property", key: string, value: string) =>
    `<meta ${attribute}="${key}" content="${escape(value)}" />`;
  const og = (key: string, value: string) => meta("property", `og:${key}`, value);
  const tags = [
    og("type", "website"),
    og("site_name", SITE_NAME),
    og("url", SITE_URL + card.path),
    og("title", card.title),
    og("description", card.description),
    og("image", SITE_URL + card.image),
    og("image:type", "image/png"),
    og("image:width", "1200"),
    og("image:height", "630"),
    og("image:alt", card.alt),
    meta("name", "twitter:card", "summary_large_image"),
  ];
  return html
    .replace(/<title>[^<]*<\/title>/, `<title>${escape(card.title)}</title>`)
    .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/>/, meta("name", "description", card.description))
    .replaceAll(/\s*<meta (?:property="og:|name="twitter:)[^>]*>/g, "")
    .replace("</head>", `  ${tags.join("\n    ")}\n  </head>`);
}

/**
 * Writes each page's preview tags (src/social.ts) into it: the four pages here, the example
 * routes as build/example-routes.ts copies them.
 *
 * @param cardOf The preview for a page path such as `/libraries/`, or undefined for none (the code page's frame).
 */
export function socialTags(cardOf: (path: string) => SocialCard | undefined): Plugin {
  return {
    name: "social-tags",
    transformIndexHtml: {
      order: "post",
      handler(html, { path }) {
        const card = cardOf(path.replace(/index\.html$/, ""));
        return card ? withSocialTags(html, card) : html;
      },
    },
  };
}
