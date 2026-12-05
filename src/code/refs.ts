import type { Part } from "./sources";

/**
 * One of the library's components a usage file uses, with where to read about it and where it is
 * implemented: src/libs/<id>/usage/refs.ts lists them for every part.
 */
export interface ComponentRef {
  /** As the code names it (`VBtn`, `SelectTrigger`), or the element for a native one (`<button>`). */
  name: string;
  /** Its docs page. */
  docs?: string;
  /**
   * Its implementation on GitHub, at the installed version: `{version}` in it is replaced by the
   * installed version (`https://github.com/vuetifyjs/vuetify/blob/v{version}/…`). For a copy-paste
   * library, the copy in this repository, which is what runs.
   */
  source?: string;
}

/** For each part the library has a usage file for. */
export type UsageRefs = Partial<Record<Part, ComponentRef[]>>;

/**
 * The license its implementation files are under, as its license file says: shown with every file
 * the page reads, as the license asks of a copy. A copy-paste library's is its upstream project's.
 */
export interface License {
  /** `MIT`, `Apache-2.0`, … */
  name: string;
  /** Its copyright line, as the license file has it. */
  copyright: string;
  /** The license file on GitHub, at the same tag or commit as the sources (`{version}` as in them). */
  url: string;
}

/**
 * Which version of a component's implementation its source is, and why that one:
 * - `installed`: the package's git tag for the installed version, the code the result runs
 * - `copy`: this repository's copy of a copy-paste component, which is what runs
 * - `commit`: the upstream commit a copy-paste component was copied at
 */
export interface Pin {
  kind: "installed" | "copy" | "commit";
  /** The branch, tag or commit in the link: `v3.11.2`, `@ark-ui/vue@5.40.1`, a sha. */
  ref: string;
  /** For `installed`, npm's latest when it's another version, and the same file at its tag. */
  latest?: { version: string; source: string };
}

export interface ResolvedRef extends ComponentRef {
  pin?: Pin;
}

const files = import.meta.glob<UsageRefs>("../libs/*/usage/refs.ts", { import: "refs", eager: true });

const SELF = "https://github.com/naitokosuke/awesome-vue-ui-collections/";

/** The branch, tag or commit in a GitHub link: up to the `/` after `{version}` when it's templated, else its first segment. */
function gitRef(template: string) {
  const rest = template.split("/blob/")[1] ?? "";
  const at = rest.indexOf("{version}");
  return at === -1 ? rest.split("/")[0]! : rest.slice(0, rest.indexOf("/", at));
}

function pinOf(template: string, version: string | null, latest: string | null): Pin | undefined {
  const ref = gitRef(template);
  if (!template.includes("{version}")) return { kind: template.startsWith(SELF) ? "copy" : "commit", ref };
  if (!version) return undefined;
  return {
    kind: "installed",
    ref: ref.replaceAll("{version}", version),
    latest:
      latest && latest !== version ? { version: latest, source: template.replaceAll("{version}", latest) } : undefined,
  };
}

/**
 * The library's components behind its usage of the part, `{version}` filled in with the installed
 * version (none when it has no refs file). `latest` is npm's, to say when the installed one isn't it.
 */
export function refsOf(lib: string, part: Part, version: string | null, latest: string | null = null): ResolvedRef[] {
  const refs = files[`../libs/${lib}/usage/refs.ts`]?.[part] ?? [];
  return refs.map((ref) => ({
    ...ref,
    // Without a known version, a versioned link would lead nowhere: left out.
    source: ref.source?.includes("{version}") && !version ? undefined : ref.source?.replaceAll("{version}", version!),
    pin: ref.source ? pinOf(ref.source, version, latest) : undefined,
  }));
}

const licenses = import.meta.glob<License>("../libs/*/usage/refs.ts", { import: "license", eager: true });

/** The library's license, `{version}` filled in; null when it has none declared or no known version for a versioned link. */
export function licenseOf(lib: string, version: string | null): License | null {
  const license = licenses[`../libs/${lib}/usage/refs.ts`];
  if (!license || (license.url.includes("{version}") && !version)) return null;
  return { ...license, url: license.url.replaceAll("{version}", version!) };
}
