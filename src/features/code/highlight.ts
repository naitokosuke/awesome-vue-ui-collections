import { shallowRef } from "vue";
import { createHighlighterCore, type HighlighterCore } from "shiki/core";
import { createOnigurumaEngine } from "shiki/engine/oniguruma";

/**
 * Shiki with its WebAssembly regex engine (Oniguruma, the TextMate grammars' own), loaded on first
 * use with only what the page shows: Vue SFCs, TypeScript, a library's implementation in TSX or
 * JavaScript, and a setup's shell, CSS and JSON, in a light and a dark theme.
 */
let highlighter: Promise<HighlighterCore> | undefined;

export type Lang = "vue" | "typescript" | "tsx" | "javascript" | "shellscript" | "css" | "json" | "sass" | "html";

function load() {
  highlighter ??= createHighlighterCore({
    themes: [import("shiki/themes/github-light.mjs"), import("shiki/themes/github-dark.mjs")],
    langs: [
      import("shiki/langs/vue.mjs"),
      import("shiki/langs/typescript.mjs"),
      import("shiki/langs/tsx.mjs"),
      import("shiki/langs/javascript.mjs"),
      import("shiki/langs/shellscript.mjs"),
      import("shiki/langs/css.mjs"),
      import("shiki/langs/json.mjs"),
      import("shiki/langs/sass.mjs"),
      import("shiki/langs/html.mjs"),
    ],
    engine: createOnigurumaEngine(import("shiki/wasm")),
  });
  return highlighter;
}

/**
 * `code` as highlighted HTML, both themes at once: each token carries `--shiki-light` and
 * `--shiki-dark` colours, and the page's CSS picks one (no re-highlighting on a theme switch).
 */
export async function highlight(code: string, lang: Lang): Promise<string> {
  return (await load()).codeToHtml(code, {
    lang,
    themes: { light: "github-light", dark: "github-dark" },
    defaultColor: false,
  });
}

/** Shiki, once loaded (null until then), for highlighting synchronously as the user types. */
export const loadedHighlighter = shallowRef<HighlighterCore | null>(null);
void load().then((loaded) => (loadedHighlighter.value = loaded));

/** `code` highlighted synchronously with a loaded `highlighter`, as `highlight()` does. */
export const highlightSync = (highlighter: HighlighterCore, code: string, lang: Lang) =>
  highlighter.codeToHtml(code, {
    lang,
    themes: { light: "github-light", dark: "github-dark" },
    defaultColor: false,
  });
