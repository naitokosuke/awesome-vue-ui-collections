import { describe, expect, test } from "vite-plus/test";
import { socialHead } from "./head";
import { SITE_URL } from "./social";

/** What a page at `path` gets from `head()`, as Void calls it when it prerenders the page. */
const headOf = (path: string) => socialHead({ req: { path } } as Parameters<typeof socialHead>[0], {});

describe("head()", () => {
  test("titles the page and writes its link preview, without the config's title template", async () => {
    const head = (await headOf("/examples/todos/vuetify/"))!;
    expect(head.title).toBe("Vuetify · Todos · Examples · awesome-vue-ui-collections");
    expect(head.titleTemplate).toBe("");
    const meta = Object.fromEntries(
      (head.meta ?? []).map(({ name, property, content }) => [name ?? property, content]),
    );
    expect(meta["og:url"]).toBe(`${SITE_URL}/examples/todos/vuetify/`);
    expect(meta["og:image"]).toBe(`${SITE_URL}/og/examples/todos/vuetify.png`);
    expect(meta["twitter:card"]).toBe("summary_large_image");
    expect(meta["description"]).toBe(meta["og:description"]);
  });

  test("fails a page without a preview rather than ship it untitled", async () => {
    await expect(async () => headOf("/examples/nope/")).rejects.toThrow("no link preview");
  });
});
