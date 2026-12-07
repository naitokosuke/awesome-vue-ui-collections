import { globSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { describe, expect, test } from "vite-plus/test";
import { imagePath, pageOfImage, socialCard, socialData, socialPaths } from "./social.ts";

const load = (pattern: string) =>
  Promise.all(globSync(pattern).map(async (file) => (await import(pathToFileURL(file).href)).meta));
const data = socialData(await load("src/libs/*/meta.ts"), await load("src/features/examples/apps/*/meta.ts"));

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
    for (const path of ["/code/frame/", "/examples/nope/", "/examples/todos/primevue/", "/missing/"]) {
      expect(socialCard(path, data), path).toBeUndefined();
    }
    expect(pageOfImage("/og/index.svg")).toBeNull();
  });

  test("a library's build of an example is titled by the breadcrumb, deepest first", () => {
    const card = socialCard("/examples/todos/vuetify/", data)!;
    expect(card.title).toBe("Vuetify · Todos · Examples · awesome-vue-ui-collections");
    expect(card.image).toBe("/og/examples/todos/vuetify.png");
  });
});
