import { describe, expect, test } from "vite-plus/test";
import { refsOf } from "./refs";

describe("refsOf pins each implementation to a version", () => {
  test("a package's to the tag of its installed version, with npm's latest when it's another", () => {
    const [ref] = refsOf("ark-ui", "TextInput", "5.40.1", "5.41.0");
    expect(ref?.source).toContain("/blob/@ark-ui/vue@5.40.1/");
    expect(ref?.pin).toEqual({
      kind: "installed",
      ref: "@ark-ui/vue@5.40.1",
      latest: { version: "5.41.0", source: ref!.source!.replace("@5.40.1/", "@5.41.0/") },
    });
  });

  test("no latest when the installed version is npm's latest", () => {
    expect(refsOf("vuetify", "Button", "4.3.6", "4.3.6")[0]?.pin?.latest).toBeUndefined();
  });

  test("no source or pin without an installed version", () => {
    expect(refsOf("vuetify", "Button", null)[0]).toMatchObject({ source: undefined, pin: undefined });
  });

  test("a copy-paste library's to this repository's copy, or the upstream commit it was copied at", () => {
    expect(refsOf("shadcn-vue", "Button", null)[0]?.pin).toEqual({ kind: "copy", ref: "main" });
    expect(refsOf("vue-bits", "Card", null)[0]?.pin).toMatchObject({
      kind: "commit",
      ref: expect.stringMatching(/^[0-9a-f]{40}$/),
    });
  });
});
