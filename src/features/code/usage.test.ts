import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { describe, expect, test } from "vite-plus/test";
import { transpile } from "./compile";
import type { UsageRefs } from "../../libs/refs";
import { libraries } from "../../libs";
import { KIND_PARTS, PARTS } from "./sources";

const usages = import.meta.glob<string>("../../libs/*/usage/*.vue", { query: "?raw", import: "default", eager: true });
const kits = Object.keys(import.meta.glob("../../libs/*/kit/index.ts")).map((file) => file.split("/")[3]!);
const { dependencies } = JSON.parse(readFileSync("package.json", "utf8")) as { dependencies: Record<string, string> };

/** The package a bare specifier is from: `@scope/name/sub` → `@scope/name`. */
const packageOf = (specifier: string) =>
  specifier
    .split("/")
    .slice(0, specifier.startsWith("@") ? 2 : 1)
    .join("/");

describe("usage files (src/libs/<id>/usage/<Part>.vue)", () => {
  test.each(kits)("%s has one for the parts it provides, and at least a few", (lib) => {
    const parts = PARTS.filter((part) => `../../libs/${lib}/usage/${part}.vue` in usages);
    expect(parts.length).toBeGreaterThanOrEqual(3);
    // Only the parts its kind is compared on: a fancy library's effects, the others' UI parts.
    const kind = libraries.find((candidate) => candidate.id === lib)!.kind;
    for (const part of parts) expect(KIND_PARTS[kind], `${part} for a ${kind} library`).toContain(part);
  });

  test.each(Object.entries(usages))(
    "%s compiles, imports only what the page can load, and none of the kit",
    (path, source) => {
      expect(PARTS).toContain(path.split("/").at(-1)!.replace(".vue", ""));
      // Written as for a plain app: nothing of this site (its mount context, its overlay host, notes about it).
      expect(source).not.toMatch(/useMountContext|\/mount["']|\boverlay host\b|\bthis (site|page)\b/i);
      const filename = path.replace("../../", "src/");
      const { specifiers } = transpile(source, filename);
      for (const specifier of specifiers) {
        expect(specifier).not.toMatch(/workspace|\/kit\b/);
        if (specifier.startsWith(".")) {
          const target = join(dirname(filename), specifier);
          const found = [target, `${target}.ts`, `${target}.vue`, `${target}/index.ts`].some((file) =>
            existsSync(file),
          );
          expect(found, `${specifier} from ${filename}`).toBe(true);
        } else if (specifier !== "vue" && !specifier.startsWith("~icons/")) {
          expect(Object.keys(dependencies), specifier).toContain(packageOf(specifier));
        }
      }
    },
  );

  const refFiles = import.meta.glob<UsageRefs>("../../libs/*/usage/refs.ts", { import: "refs", eager: true });

  test.each(kits)("%s lists the components each usage uses, with links (usage/refs.ts)", (lib) => {
    const refs = refFiles[`../../libs/${lib}/usage/refs.ts`];
    expect(refs, "usage/refs.ts").toBeDefined();
    // Exactly the parts it has usage files for.
    const parts = PARTS.filter((part) => `../../libs/${lib}/usage/${part}.vue` in usages);
    expect(Object.keys(refs!).sort()).toEqual([...parts].sort());
    for (const part of parts) {
      const source = usages[`../../libs/${lib}/usage/${part}.vue`] ?? "";
      // A part is only shown for a library that provides it: one of its own components, not a native stand-in.
      expect(
        refs![part]!.some(({ name }) => !name.startsWith("<")),
        `${part} uses a component of the library`,
      ).toBe(true);
      for (const { name, docs, source: link } of refs![part]!) {
        // As written in the code: `VBtn`, `<v-btn`, `Select.Trigger`, or a native `<button>`.
        const kebab = name.replace(/(?<=[a-z0-9])(?=[A-Z])|(?<=[A-Z])(?=[A-Z][a-z])/g, "-").toLowerCase();
        const used = name.startsWith("<")
          ? source.includes(name.slice(0, -1))
          : new RegExp(`\\b${name.replace(".", "\\.")}\\b`).test(source) || source.includes(`<${kebab}`);
        expect(used, `${part}: ${name}`).toBe(true);
        if (docs) expect(docs, `${part}: ${name}`).toMatch(/^https:\/\//);
        if (link) expect(link, `${part}: ${name}`).toMatch(/^https:\/\/github\.com\/[^/]+\/[^/]+\/blob\//);
      }
    }
  });
});

describe("setup files (src/libs/<id>/usage/setup/)", () => {
  const setups = import.meta.glob<string>("../../libs/*/usage/setup/**/*", {
    query: "?raw",
    import: "default",
    eager: true,
  });

  test.each(kits)("%s shows how its docs install it, and nothing of this site", (lib) => {
    const prefix = `../../libs/${lib}/usage/setup/`;
    const files = Object.entries(setups).filter(([file]) => file.startsWith(prefix));
    const paths = files.map(([file]) => file.slice(prefix.length));
    expect(paths).toContain("install.sh");
    for (const [file, source] of files) {
      expect(source, file).not.toMatch(/workspace|\bkit\b|mountLibrary|useMountContext|avc-|hk-/);
    }
  });
});
