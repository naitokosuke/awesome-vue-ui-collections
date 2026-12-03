import { type Component, defineComponent, h, inject, type InjectionKey, provide } from "vue";
import type { Kit } from "./kit";
import Workspace from "./Workspace.vue";

const kitKey: InjectionKey<Kit> = Symbol("kit");

/** The library's primitives, inside the workspace's app. */
export function useKit(): Kit {
  const kit = inject(kitKey);
  if (!kit) throw new Error("useKit() called outside a workspace app (see workspaceRoot())");
  return kit;
}

/** The root of a library's workspace app: the workspace, built from `kit`, inside the kit's Root. */
export function workspaceRoot(kit: Kit, libName: string): Component {
  return defineComponent({
    name: "WorkspaceRoot",
    setup() {
      provide(kitKey, kit);
      return () => h(kit.Root, null, { default: () => h(Workspace, { libName }) });
    },
  });
}
