/**
 * The Result frame (code/frame.html): one library's usage, compiled and run in a window of its own,
 * as in an app. What it teleports to `<body>`, positions as fixed or opens in the top layer stays
 * in this frame, and the page's light or dark mode is, to the code, the system's (`prefers-color-scheme`,
 * so `usePreferredDark()` follows it). The code page
 * sends it what to show (FrameState) and hears back how tall it is and whether the code built.
 */
import "../tokens.css";
import { type Component, type EffectScope, h } from "vue";
import { controls } from "../store";
import { mountExample, workspaceLibraries } from "../workspace/kits";
import type { Compiled } from "./compile";

/** The usage files as Vite built them: what an unedited one shows, with no compiler loaded. */
const prebuilt = import.meta.glob<{ default: Component }>("../libs/*/usage/*.vue");

/** The usage, prebuilt while it's unedited; an edit loads the compiler (compile.ts) the first time. */
async function compile(state: FrameState): Promise<Compiled> {
  const load = state.edited ? undefined : prebuilt[state.path.replace(/^src\//, "../")];
  if (load) return { component: (await load()).default, css: "" };
  const { compileSfc } = await import("./compile");
  return compileSfc(state.source, state.path);
}

export interface FrameState {
  lib: string;
  source: string;
  /** The usage file's path from the repository root, which its relative imports start from. */
  path: string;
  /** It differs from the file: compiled in the browser, not the prebuilt one. */
  edited: boolean;
  dark: boolean;
  /** CSS variables set on the frame's root (a headless library's style). */
  vars: Record<string, string>;
  /** It opens something over itself (a listbox, a calendar, a dialog), which needs the room. */
  roomy: boolean;
}

export type FrameMessage =
  | { type: "ready" }
  | { type: "height"; height: number }
  /** The code sent last built (error null) or didn't; when it didn't, the last good build stays. */
  | { type: "built"; error: string | null }
  | { type: "error"; message: string };

const post = (message: FrameMessage) => parent.postMessage(message, location.origin);

const root = document.documentElement;
/** Where the shown build renders, and its styles. */
let canvas = document.getElementById("canvas")!;
let style = document.head.appendChild(document.createElement("style"));
const resized = new ResizeObserver(() => post({ type: "height", height: canvas.offsetHeight }));
resized.observe(canvas);

/**
 * `prefers-color-scheme` as the page's dark switch says, not the system: a frame follows the
 * system's, whatever the color-scheme of its `<iframe>`.
 */
const schemes = new Map<string, { query: MediaQueryList; dark: boolean }>();
const systemMatchMedia = matchMedia.bind(window);
window.matchMedia = (media: string) => {
  const scheme = /prefers-color-scheme:\s*(dark|light)/.exec(media);
  if (!scheme) return systemMatchMedia(media);
  const existing = schemes.get(media);
  if (existing) return existing.query;
  const query = Object.assign(new EventTarget(), {
    media,
    matches: false,
    onchange: null,
    addListener: (listener: (event: MediaQueryListEvent) => void) =>
      query.addEventListener("change", listener as EventListener),
    removeListener: (listener: (event: MediaQueryListEvent) => void) =>
      query.removeEventListener("change", listener as EventListener),
  }) as unknown as MediaQueryList & { matches: boolean };
  schemes.set(media, { query, dark: scheme[1] === "dark" });
  query.matches = (scheme[1] === "dark") === controls.isDark;
  return query;
};

function setScheme(dark: boolean) {
  for (const { query, dark: wantsDark } of schemes.values()) {
    const matches = wantsDark === dark;
    if (query.matches === matches) continue;
    (query as { matches: boolean }).matches = matches;
    const event = Object.assign(new Event("change"), { matches, media: query.media });
    query.dispatchEvent(event);
    (query.onchange as ((event: Event) => void) | null)?.(event);
  }
}

let shown: FrameState | null = null;
let mounted: EffectScope | null = null;
let attrs: string[] = [];
let run = 0;

function report(cause: unknown) {
  console.error(cause);
  post({ type: "error", message: cause instanceof Error ? cause.message : String(cause) });
}

/** The library's look (its light or dark attributes), the scheme and the variables, on the root: its popups get them too. */
function dress(state: FrameState) {
  const lib = workspaceLibraries.find((candidate) => candidate.id === state.lib)!;
  for (const name of attrs) root.removeAttribute(name);
  const next = { "data-lib": lib.id, ...(state.dark ? lib.darkAttrs : lib.lightAttrs) };
  for (const [name, value] of Object.entries(next)) {
    if (name === "class") root.classList.add(...value.split(" "));
    else root.setAttribute(name, value);
  }
  attrs = Object.keys(next).filter((name) => name !== "class");
  if (!state.dark) for (const name of lib.darkAttrs?.class?.split(" ") ?? []) root.classList.remove(name);
  if (state.dark) for (const name of lib.lightAttrs?.class?.split(" ") ?? []) root.classList.remove(name);
  root.style.cssText = "";
  root.style.colorScheme = state.dark ? "dark" : "light";
  for (const [name, value] of Object.entries(state.vars)) root.style.setProperty(name, value);
  root.classList.toggle("roomy", state.roomy);
  controls.isDark = state.dark;
  setScheme(state.dark);
}

async function build(state: FrameState) {
  const current = ++run;
  const lib = workspaceLibraries.find((candidate) => candidate.id === state.lib)!;
  let compiled;
  try {
    compiled = await compile(state);
  } catch (error) {
    if (current === run) post({ type: "built", error: (await import("./compile")).describe(error) });
    return;
  }
  if (current !== run) return;
  post({ type: "built", error: null });
  // Rendered off to the side, then swapped in for the last one in one go: no blank in between.
  // Laid out (so what measures itself on mount, a canvas or a text split, gets its size), not seen.
  const next = document.createElement("div");
  next.className = "canvas pending";
  canvas.after(next);
  const nextStyle = document.createElement("style");
  nextStyle.textContent = compiled.css;
  document.head.append(nextStyle);
  try {
    const app = () => h(compiled.component);
    const effects = await mountExample(
      lib,
      { id: "code", name: "Code", order: 0, summary: "A usage from the code page.", load: async () => app },
      next,
      report,
      true,
    );
    if (current !== run) {
      effects.stop();
      nextStyle.remove();
      next.remove();
      return;
    }
    mounted?.stop();
    style.remove();
    style = nextStyle;
    canvas.remove();
    resized.unobserve(canvas);
    next.classList.remove("pending");
    canvas = next;
    resized.observe(canvas);
    mounted = effects;
  } catch (cause) {
    nextStyle.remove();
    next.remove();
    if (current === run) report(cause);
  }
}

addEventListener("message", (event: MessageEvent<FrameState>) => {
  if (event.origin !== location.origin || event.source !== parent) return;
  const state = event.data;
  dress(state);
  if (!shown || shown.lib !== state.lib || shown.source !== state.source || shown.path !== state.path) {
    void build(state);
  }
  shown = state;
});

post({ type: "ready" });
