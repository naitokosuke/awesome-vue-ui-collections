/**
 * What holds for every example and every library: each library with demos has a kit, and each
 * library builds each example without an error. The examples' own tests drive them further.
 */
import "../../../shared/styles/tokens.css";
import { describe, expect, test } from "vite-plus/test";
import { libraries } from "../../../libs";
import { workspaceLibraries } from "../../../shared/kits";
import { EXAMPLES } from ".";
import { mountForTest } from "./testing";

test("every library with demos has a kit", () => {
  expect(workspaceLibraries.map((lib) => lib.id)).toEqual(libraries.filter((lib) => lib.load).map((lib) => lib.id));
});

describe.each(EXAMPLES)("$id", (example) => {
  test.each(workspaceLibraries)("$id builds it", async (lib) => {
    const { app, errors } = await mountForTest(example.id, lib);
    await expect.element(app.getByRole("heading", { level: 1 })).toBeVisible();
    expect(errors).toEqual([]);
  });
});
