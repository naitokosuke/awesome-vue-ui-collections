import { defineParamParser, miss } from "vue-router/experimental";
import { workspaceLibraries, type WorkspaceLibrary } from "../kits";

/** `/examples/<example>/<lib>`: the library itself, by id; an unknown id doesn't match the route. */
export const parser = defineParamParser<WorkspaceLibrary>({
  get: (id) => workspaceLibraries.find((lib) => lib.id === id) ?? miss(`"${id}" has no example`),
  set: (lib) => lib.id,
});
