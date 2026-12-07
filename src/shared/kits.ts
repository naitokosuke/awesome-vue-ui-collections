/**
 * The libraries' kits (src/libs/kit.ts), and how an app built from one is mounted: the examples'
 * pages mount each library's build of an example, the code page's frame each usage.
 */
import { type Component, type EffectScope, effectScope } from "vue";
import { libraries } from "../libs";
import type { Kit } from "../libs/kit";
import { DEMOS, type DemoKey, type Library, type LibraryModule } from "../libs/types";
import { libraryControls } from "./store";
import { exampleRoot } from "./useKit";

/** An app built from a kit with `useKit()`, loaded on demand: an example's, or a usage on the code page. */
export interface KitApp {
  load: () => Promise<Component>;
}

const kits = import.meta.glob<Kit>("../libs/*/kit/index.ts", { import: "default" });

export interface WorkspaceLibrary extends Library {
  load: () => Promise<LibraryModule>;
  loadKit: () => Promise<Kit>;
}

/**
 * Every library with a kit (src/libs/<id>/kit/index.ts). Every library with demos must have one;
 * src/features/examples/apps/examples.browser.test.ts checks that.
 */
export const workspaceLibraries: WorkspaceLibrary[] = libraries.flatMap((lib) => {
  const loadKit: (() => Promise<Kit>) | undefined = kits[`../libs/${lib.id}/kit/index.ts`];
  return lib.load && loadKit !== undefined ? [{ ...lib, load: lib.load, loadKit }] : [];
});

/**
 * Mounts `lib`'s build of `example` into `scope` (an element carrying its `data-lib`), through the
 * library's own adapter, so its plugins, theme and workarounds are the ones the compare page uses.
 * Stop the returned effect scope to unmount it; a failed mount is undone before it throws.
 */
export async function mountExample(
  lib: WorkspaceLibrary,
  example: KitApp,
  scope: HTMLElement,
  reportError: (error: unknown) => void,
  /** It has the document to itself (see MountContext.standalone). */
  standalone = false,
): Promise<EffectScope> {
  const [mod, kit, app] = await Promise.all([lib.load(), lib.loadKit(), example.load()]);
  const effects = effectScope(true);
  try {
    effects.run(() =>
      mod.mount({
        // Its demo cells and overlay host are all the one scope element.
        cells: Object.fromEntries(DEMOS.map((demo) => [demo, scope])) as Record<DemoKey, HTMLElement>,
        overlay: scope,
        controls: libraryControls,
        reportError,
        root: exampleRoot(kit, app, lib.name),
        standalone,
      }),
    );
  } catch (error) {
    effects.stop();
    throw error;
  }
  return effects;
}

/** The library with this id, which must have a kit (a route's param: only real ones are prerendered). */
export function workspaceLibraryOf(id: string): WorkspaceLibrary {
  const lib = workspaceLibraries.find((candidate) => candidate.id === id);
  if (!lib) throw new Error(`"${id}" has no example`);
  return lib;
}
