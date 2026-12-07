import { type Component, defineComponent, h, inject, type InjectionKey, provide } from "vue";
import type { Kit } from "../libs/kit";

const kitKey: InjectionKey<Kit> = Symbol("kit");

/** The library's primitives, inside an example's app. */
export function useKit(): Kit {
  const kit = inject(kitKey);
  if (!kit) throw new Error("useKit() called outside an example's app (see exampleRoot())");
  return kit;
}

/** The root of a library's build of an example: the example's `app`, built from `kit`, inside the kit's Root. */
export function exampleRoot(kit: Kit, app: Component, libName: string): Component {
  return defineComponent({
    name: "ExampleRoot",
    setup() {
      provide(kitKey, kit);
      return () => h(kit.Root, null, { default: () => h(app, { libName }) });
    },
  });
}
