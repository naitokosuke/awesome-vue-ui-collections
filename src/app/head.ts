import { defineHead } from "void";
import { SITE_NAME, SITE_URL, socialCard } from "./social";
import { site } from "./site";

/**
 * A page's `head()`: its title, description and link preview tags (src/app/social.ts), by its path.
 * The titles already end with the site's name, so the config's title template is dropped.
 */
export const socialHead = defineHead((c) => {
  const card = socialCard(c.req.path, site);
  if (!card) throw new Error(`${c.req.path}: no link preview (src/app/social.ts)`);
  const og = (key: string, content: string) => ({ property: `og:${key}`, content });
  return {
    title: card.title,
    titleTemplate: "",
    meta: [
      { name: "description", content: card.description },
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
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
});
