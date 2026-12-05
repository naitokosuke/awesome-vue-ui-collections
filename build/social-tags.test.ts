import { globSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { describe, expect, test } from "vite-plus/test";
import { imagePath, pageOfImage, SITE_URL, socialCard, socialData, socialPaths } from "../src/social.ts";
import { withSocialTags } from "./social-tags.ts";

const load = (pattern: string) =>
  Promise.all(globSync(pattern).map(async (file) => (await import(pathToFileURL(file).href)).meta));
const data = socialData(await load("src/libs/*/meta.ts"), await load("src/workspace/examples/*/meta.ts"));

describe("link previews", () => {
  test("every page has a card, and its image maps back to it", () => {
    const paths = socialPaths(data);
    // The four pages, then each example and each library's build of it.
    expect(paths).toHaveLength(4 + data.examples.length * (1 + data.shown.length));
    for (const path of paths) {
      const card = socialCard(path, data);
      expect(card, path).toBeDefined();
      expect(pageOfImage(imagePath(path)), path).toBe(path);
    }
  });

  test("pages without one get none", () => {
    for (const path of ["/code/frame.html", "/examples/nope/", "/examples/todos/primevue/", "/missing/"]) {
      expect(socialCard(path, data), path).toBeUndefined();
    }
    expect(pageOfImage("/og/index.svg")).toBeNull();
  });

  test("a copied page gets its own title, description and tags, once", () => {
    const card = socialCard("/examples/todos/vuetify/", data)!;
    const page = `<html><head>
    <title>Examples · x</title>
    <meta
      name="description"
      content="old"
    />
    <meta property="og:title" content="old" />
  </head></html>`;
    const html = withSocialTags(withSocialTags(page, card), card);
    expect(html).toContain("<title>Vuetify · Todos · Examples · awesome-vue-ui-collections</title>");
    expect(html).not.toContain('content="old"');
    expect(html.match(/property="og:title"/g)).toHaveLength(1);
    expect(html).toContain(`<meta property="og:image" content="${SITE_URL}/og/examples/todos/vuetify.png" />`);
    expect(html).toContain(`<meta property="og:url" content="${SITE_URL}/examples/todos/vuetify/" />`);
    expect(html).toContain('<meta name="twitter:card" content="summary_large_image" />');
  });
});
