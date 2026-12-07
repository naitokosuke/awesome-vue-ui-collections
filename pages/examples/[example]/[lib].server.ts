import type { PageParams } from "void/routes";
import { socialHead } from "../../../src/app/head";
import { site } from "../../../src/app/site";

// Rendered in the browser only: it reads the color mode from localStorage.
export const ssr = false;

export const head = socialHead;

/** Each library with demos building each example: no other URL under `/examples/` gets a page. */
export function getPrerenderPaths(): PageParams<"/examples/[example]/[lib]/">[] {
  return site.examples.flatMap((example) => site.shown.map((lib) => ({ example: example.id, lib: lib.id })));
}
