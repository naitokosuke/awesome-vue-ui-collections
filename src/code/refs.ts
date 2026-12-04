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

const files = import.meta.glob<UsageRefs>("../libs/*/usage/refs.ts", { import: "refs", eager: true });

/** The library's components behind its usage of the part, `{version}` filled in (none when it has no refs file). */
export function refsOf(lib: string, part: Part, version: string | null): ComponentRef[] {
  const refs = files[`../libs/${lib}/usage/refs.ts`]?.[part] ?? [];
  return refs.map((ref) => ({
    ...ref,
    // Without a known version, a versioned link would lead nowhere: left out.
    source: ref.source?.includes("{version}") && !version ? undefined : ref.source?.replaceAll("{version}", version!),
  }));
}
