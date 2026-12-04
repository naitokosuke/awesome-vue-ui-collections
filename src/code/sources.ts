import { KIT_PARTS } from "../workspace/kit";
import type { Kind } from "../libs/types";
import type { Lang } from "./highlight";

/**
 * What a kind's libraries are compared on, in the order the page lists them. Most kinds are about
 * the parts an app's UI is built from: the kit's (but Root, a library's provider, which is part of
 * its setup). Fancy libraries play another role, making a page come alive, so they are compared on
 * the effects their docs lead with. A library has a usage file for a part,
 * `src/libs/<id>/usage/<Part>.vue`, only when it provides a component for it: the small UI written
 * the way that library's own docs would. A tab lists the parts its libraries provide.
 */
const UI_PARTS = [...KIT_PARTS.filter((part) => part !== "Root"), "Switch"] as const;

export const PARTS = [...UI_PARTS, "TextAnimation", "Background", "Animation"] as const;
export type Part = (typeof PARTS)[number];

const EFFECT_PARTS: readonly Part[] = ["TextAnimation", "Background", "Animation", "Button", "Card"];

export const KIND_PARTS: Record<Kind, readonly Part[]> = {
  "styled": UI_PARTS,
  "copy-paste": UI_PARTS,
  "headless": UI_PARTS,
  "fancy": EFFECT_PARTS,
};
export type Subject = "Setup" | Part;

export interface Source {
  code: string;
  lang: Lang;
  /** Where it is: from the repository root, or for a setup file, in the app it sets up (`src/main.ts`). */
  path: string;
}

const usages = import.meta.glob<string>("../libs/*/usage/*.vue", { query: "?raw", import: "default" });
/**
 * How each library is set up in a Vite + Vue app, as its own docs say: `src/libs/<id>/usage/setup/`
 * holds the files of that app it adds or changes (`install.sh`, `vite.config.ts`, `src/main.ts`, …).
 * Shown, not run (and not type-checked: they belong to that app).
 */
const setups = import.meta.glob<string>("../libs/*/usage/setup/**/*", { query: "?raw", import: "default" });

const LANGS: Record<string, Lang> = {
  vue: "vue",
  ts: "typescript",
  sh: "shellscript",
  css: "css",
  json: "json",
  sass: "sass",
  html: "html",
};
/** The order a setup is done in: install, configure, then the app's entry. */
const SETUP_ORDER = ["install.sh", "vite.config.ts", "components.json", "index.html"];
const rank = (path: string) => {
  const index = SETUP_ORDER.indexOf(path);
  return index === -1 ? (path === "src/main.ts" ? SETUP_ORDER.length + 1 : SETUP_ORDER.length) : index;
};

/** Whether `lib` provides `part`: it has a usage file for it. */
export const provides = (lib: string, part: Part) => `../libs/${lib}/usage/${part}.vue` in usages;

/** `lib`'s usage file for `part`, or null when it has none. */
export async function loadUsage(lib: string, part: Part): Promise<Source | null> {
  const file = `../libs/${lib}/usage/${part}.vue`;
  const load = usages[file];
  return load ? { code: `${(await load()).trimEnd()}\n`, lang: "vue", path: file.replace("../", "src/") } : null;
}

/** How `lib` is set up in an app of its own, file by file, in the order it's done. */
export async function loadSetup(lib: string): Promise<Source[]> {
  const prefix = `../libs/${lib}/usage/setup/`;
  const files = Object.keys(setups).filter((file) => file.startsWith(prefix));
  const sources = await Promise.all(
    files.map(async (file) => ({
      code: `${(await setups[file]!()).trimEnd()}\n`,
      lang: LANGS[file.split(".").at(-1)!] ?? "typescript",
      path: file.slice(prefix.length),
    })),
  );
  return sources.sort((a, b) => rank(a.path) - rank(b.path) || a.path.localeCompare(b.path));
}

/** Lines of code, blank lines and comment-only lines left out. */
export function countLines(code: string): number {
  return code.split("\n").filter((line) => {
    const text = line.trim();
    return text !== "" && !/^(\/\/|\/\*|\*|<!--|#)/.test(text);
  }).length;
}
