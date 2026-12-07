/** For the examples' browser tests: one library's build of one example, mounted on the page. */
import { onTestFinished } from "vite-plus/test";
import { page } from "vite-plus/test/browser";
import { mountExample, type WorkspaceLibrary } from "../../../shared/kits";
import { EXAMPLES } from ".";

/**
 * Mounts `lib`'s build of the example `id` in a shell, the way its page does, and unmounts it when the
 * test ends. Returns a locator for it and the errors the library reported (expect none).
 */
export async function mountForTest(id: string, lib: WorkspaceLibrary) {
  const example = EXAMPLES.find((candidate) => candidate.id === id);
  if (!example) throw new Error(`no example "${id}"`);
  const shell = document.createElement("div");
  shell.className = "shell";
  const scope = document.createElement("div");
  scope.dataset.lib = lib.id;
  scope.dataset.testid = `${id}-${lib.id}`;
  for (const [name, value] of Object.entries(lib.lightAttrs ?? {})) scope.setAttribute(name, value);
  shell.append(scope);
  document.body.append(shell);
  const errors: unknown[] = [];
  const effects = await mountExample(lib, example, scope, (error) => errors.push(error));
  onTestFinished(() => {
    effects.stop();
    shell.remove();
  });
  return { app: page.getByTestId(`${id}-${lib.id}`), errors };
}
