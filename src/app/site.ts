/**
 * Every library and example, read from their meta.ts files: what the pages' server files
 * (pages/**\/*.server.ts) build their titles, link previews and prerendered paths from.
 */
import type { ExampleMeta } from "../features/examples/apps/types";
import type { LibraryMeta } from "../libs/types";
import { socialData } from "./social";

const libraries = import.meta.glob<LibraryMeta>("../libs/*/meta.ts", { import: "meta", eager: true });
const examples = import.meta.glob<ExampleMeta>("../features/examples/apps/*/meta.ts", { import: "meta", eager: true });

export const site = socialData(Object.values(libraries), Object.values(examples));
