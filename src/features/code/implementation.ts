import type { Lang } from "./highlight";
import type { Source } from "./sources";

/**
 * A component's implementation, read on the page: the file its ref's `source` links to. Which
 * version that is was settled where the link is made (`refsOf`): for a package, the git tag of the
 * installed version, the one the result runs (its source as written, not the built files npm ships);
 * for a copy-paste library, the copy in this repository (what runs) or the upstream commit it was copied at.
 */

/** Links into this repository are read from the copy built into the page, which is what runs, not `main` on GitHub. */
const SELF = "https://github.com/naitokosuke/awesome-vue-ui-collections/blob/main/src/";
const copies = import.meta.glob<string>("../../libs/*/ui/**/*.{vue,ts}", { query: "?raw", import: "default" });

const LANGS: Record<string, Lang> = {
  vue: "vue",
  ts: "typescript",
  tsx: "tsx",
  js: "javascript",
  jsx: "tsx",
  css: "css",
};

/** `https://github.com/<owner>/<repo>/blob/<ref>/<path>` as raw.githubusercontent.com serves it (CORS-open). */
const raw = (url: string) =>
  url.replace(/^https:\/\/github\.com\/([^/]+\/[^/]+)\/blob\//, "https://raw.githubusercontent.com/$1/");

/** The repository path a GitHub link shows, from the file's own folder up: `packages/vuetify/src/…/VBtn.tsx`. */
function pathOf(url: string, ref: string | null) {
  const rest = url.replace(/^https:\/\/github\.com\/[^/]+\/[^/]+\/blob\//, "");
  return ref && rest.startsWith(`${ref}/`) ? rest.slice(ref.length + 1) : rest.split("/").slice(1).join("/");
}

const loaded = new Map<string, Promise<Source>>();

/** The file `source` links to, fetched once per page. `ref` is the branch, tag or commit in it, to tell it from the path. */
export function loadImplementation(source: string, ref: string | null): Promise<Source> {
  let file = loaded.get(source);
  if (!file) {
    const lang = LANGS[source.split(".").at(-1)!] ?? "typescript";
    const copy = source.startsWith(SELF) ? copies[`../../${source.slice(SELF.length)}`] : undefined;
    file = (async () => {
      const code = copy
        ? await copy()
        : await fetch(raw(source)).then((response) => {
            if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
            return response.text();
          });
      return {
        code: `${code.trimEnd()}\n`,
        lang,
        path: copy ? `src/${source.slice(SELF.length)}` : pathOf(source, ref),
      };
    })();
    // A failed fetch is tried again next time it's opened.
    file.catch(() => loaded.delete(source));
    loaded.set(source, file);
  }
  return file;
}
