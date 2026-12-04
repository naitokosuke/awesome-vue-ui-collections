import { type EffectScope, effectScope } from "vue";
import { libraries } from "../libs";
import { DEMOS, type DemoKey, type Library, type LibraryModule } from "../libs/types";
import { libraryControls } from "../store";
import type { Example, ExampleId } from "./examples";
import type { Kit } from "./kit";
import { exampleRoot } from "./useKit";

const kits = import.meta.glob<Kit>("../libs/*/kit/index.ts", { import: "default" });

export interface WorkspaceLibrary extends Library {
  load: () => Promise<LibraryModule>;
  loadKit: () => Promise<Kit>;
}

/**
 * Every library with a kit (src/libs/<id>/kit/index.ts). Every library with demos must have one;
 * examples/examples.browser.test.ts checks that.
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
  example: Example,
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

/**
 * A route of the examples app (relative to the router's base, for RouterLink): the list of examples
 * with no arguments, one example's list of libraries with `example`, a library's build of it with `lib` too.
 */
export const examplePath = (example?: ExampleId, lib?: Pick<Library, "id">) =>
  ["/examples/", example && `${example}/`, example && lib && `${lib.id}/`].filter(Boolean).join("");
