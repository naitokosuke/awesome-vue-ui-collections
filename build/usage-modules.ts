import { globSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { Plugin } from "vite-plus";

const MODULE_ID = "virtual:usage-modules";
const USAGES = "src/libs/*/usage/*.vue";

/**
 * The packages a usage file imports from (`import … from "naive-ui"`), not relative paths, and the
 * Nuxt UI components it uses without importing them (`<UButton>` → `@nuxt/ui/components/Button.vue`),
 * as Nuxt UI's Vite plugin imports them in its apps.
 */
export function packageImports(source: string): string[] {
  return [
    ...[...source.matchAll(/\bimport\s[^;]*?\bfrom\s+["']([^"'.][^"']*)["']/g)].map((match) => match[1]!),
    ...[...source.matchAll(/<U([A-Z]\w*)/g)].map((match) => `@nuxt/ui/components/${match[1]}.vue`),
  ];
}

/**
 * Exposes `virtual:usage-modules`: a loader for every package the libraries' usage files
 * (src/libs/<id>/usage/*.vue) import, by its name. The code page compiles those files in the
 * browser, edits included, so their imports are resolved from this list at run time.
 */
export function usageModules(): Plugin {
  let root = process.cwd();
  return {
    name: "usage-modules",
    configResolved(config) {
      root = config.root;
    },
    configureServer(server) {
      // A new usage file may import a package no other one does: rebuild the list.
      server.watcher.on("add", (file) => {
        if (!/[/\\]src[/\\]libs[/\\][^/\\]+[/\\]usage[/\\][^/\\]+\.vue$/.test(file)) return;
        const module = server.moduleGraph.getModuleById(`\0${MODULE_ID}`);
        if (module) server.moduleGraph.invalidateModule(module);
      });
    },
    resolveId(id) {
      if (id === MODULE_ID) return `\0${MODULE_ID}`;
    },
    load(id) {
      if (id !== `\0${MODULE_ID}`) return;
      const names = new Set<string>();
      for (const file of globSync(USAGES, { cwd: root })) {
        this.addWatchFile(join(root, file));
        for (const name of packageImports(readFileSync(join(root, file), "utf8"))) names.add(name);
      }
      names.delete("vue");
      const entries = [...names]
        .sort()
        .map((name) => `  ${JSON.stringify(name)}: () => import(${JSON.stringify(name)}),`);
      return `export default {\n${entries.join("\n")}\n};`;
    },
  };
}
