import type { Component } from "vue";
import type { ExampleMeta } from "./types";

/**
 * Every example app, found by folder: `<id>/meta.ts` (its id, name and order) and `<id>/index.vue`
 * (its root, built from the kit with `useKit()`; it gets the library's name as `libName`). Adding a
 * folder adds the example to the lists, the breadcrumb, the routes and the build.
 */
const metas = import.meta.glob<ExampleMeta>("./*/meta.ts", { import: "meta", eager: true });
const apps = import.meta.glob<Component>("./*/index.vue", { import: "default" });

export interface Example extends ExampleMeta {
  /** Its root component, loaded on demand. */
  load: () => Promise<Component>;
}

export const EXAMPLES: Example[] = Object.entries(metas)
  .map(([path, meta]) => {
    const load = apps[path.replace("meta.ts", "index.vue")];
    if (!load) throw new Error(`${path}: the example has no index.vue`);
    if (path !== `./${meta.id}/meta.ts`) throw new Error(`${path}: its id must be its folder's name`);
    return { ...meta, load };
  })
  .sort((a, b) => a.order - b.order);

export type ExampleId = string;
