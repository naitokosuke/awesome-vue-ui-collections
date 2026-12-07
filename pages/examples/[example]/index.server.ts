import type { PageParams } from "void/routes";
import { socialHead } from "../../../src/app/head";
import { site } from "../../../src/app/site";

// Rendered in the browser only: it reads the color mode from localStorage.
export const ssr = false;

export const head = socialHead;

/** Every example: no other URL under `/examples/` gets a page. */
export function getPrerenderPaths(): PageParams<"/examples/[example]/">[] {
  return site.examples.map((example) => ({ example: example.id }));
}
