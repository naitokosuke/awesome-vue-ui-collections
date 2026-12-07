import { transform } from "sucrase";
import * as vue from "vue";
import type { Component } from "vue";
import { compileScript, compileStyle, compileTemplate, parse } from "vue/compiler-sfc";
import packages from "virtual:usage-modules";

/** Files a usage file may import by a relative path: its library's own copied-in components. */
const localFiles = import.meta.glob<Record<string, unknown>>("../../libs/*/ui/**/*.{ts,vue}");

export interface Compiled {
  component: Component;
  /** Its `<style>` blocks, compiled (scoped ones under its `data-v-` attribute). */
  css: string;
}

/** `specifier` relative to `from`'s folder, as a path from the repository root (`src/libs/x/ui/button`). */
function join(from: string, specifier: string): string {
  const parts = from.split("/").slice(0, -1);
  for (const segment of specifier.split("/")) {
    if (segment === "..") parts.pop();
    else if (segment !== ".") parts.push(segment);
  }
  return parts.join("/");
}

/** Loads what `specifier` names, from a file at `from`: Vue, a package a usage file imports, or a file of its library. */
async function load(specifier: string, from: string): Promise<Record<string, unknown>> {
  if (specifier === "vue") return vue;
  if (!specifier.startsWith(".")) {
    const loader = packages[specifier];
    if (!loader) {
      throw new Error(`Can't import "${specifier}": the usage files can import ${Object.keys(packages).join(", ")}.`);
    }
    return loader();
  }
  const path = join(from, specifier).replace(/^src\//, "../../");
  const file = [path, `${path}.ts`, `${path}.vue`, `${path}/index.ts`].find((candidate) => candidate in localFiles);
  if (!file) throw new Error(`Can't import "${specifier}": no such file in the library's folder.`);
  return localFiles[file]!();
}

let count = 0;

/** A usage file compiled to a CommonJS-style module (`require`, `exports`), not run yet. */
export interface Transpiled {
  code: string;
  /** What it imports, as written. */
  specifiers: string[];
  css: string;
  /** Its scoped styles' attribute, if it has any. */
  scopeId: string | null;
}

/**
 * Compiles a Vue SFC as Vite would at build time: `<script setup>` with its template inlined
 * (TypeScript stripped by Sucrase), and its styles. Throws the first error.
 */
export function transpile(source: string, filename: string): Transpiled {
  const { descriptor, errors } = parse(source, { filename });
  if (errors[0]) throw errors[0];
  const id = `usage-${++count}`;
  const scopeId = `data-v-${id}`;
  const scoped = descriptor.styles.some((style) => style.scoped);
  let module: string;
  if (descriptor.script || descriptor.scriptSetup) {
    module = compileScript(descriptor, { id, inlineTemplate: true }).content;
  } else if (descriptor.template) {
    // A template-only file: its render function is the component.
    const template = compileTemplate({ source: descriptor.template.content, filename, id: scopeId, scoped });
    if (template.errors[0]) throw template.errors[0];
    module = `${template.code}\nexport default { render };`;
  } else throw new Error("The file has no <template> or <script setup>.");
  const { code } = transform(module, { transforms: ["typescript", "imports"] });
  const specifiers = [...new Set([...code.matchAll(/\brequire\((["'])([^"']+)\1\)/g)].map((match) => match[2]!))];
  const css = descriptor.styles
    .map((style) => {
      const result = compileStyle({ source: style.content, filename, id: scopeId, scoped: style.scoped });
      if (result.errors[0]) throw result.errors[0];
      return result.code;
    })
    .join("\n");
  return { code, specifiers, css, scopeId: scoped ? scopeId : null };
}

/**
 * Compiles a usage file in the browser (see `transpile`), loads what it imports and runs it.
 * `filename` is its path from the repository root, which its relative imports start from.
 */
export async function compileSfc(source: string, filename: string): Promise<Compiled> {
  const { code, specifiers, css, scopeId } = transpile(source, filename);
  // Its imports, loaded up front so the module can then run synchronously.
  const loaded = new Map(
    await Promise.all(specifiers.map(async (specifier) => [specifier, await load(specifier, filename)] as const)),
  );
  // Marked as ES modules, so a default import gets the module's default export.
  const require = (specifier: string) => ({ __esModule: true, ...loaded.get(specifier) });
  const exports: { default?: Component } = {};
  new Function("require", "exports", code)(require, exports);
  const component = exports.default;
  if (!component) throw new Error("The file has no component.");
  // What its template uses without importing: Nuxt UI's components, as its Vite plugin (`ui()`)
  // imports them in its apps, by name (`UButton`); those the usage files use (see usage-modules.ts).
  const used = [...new Set([...code.matchAll(/resolveComponent\b[^"\n]*"(U[A-Z]\w*)"/g)].map((match) => match[1]!))];
  const components = await Promise.all(
    used.map(async (name) => {
      const load = packages[`@nuxt/ui/components/${name.slice(1)}.vue`];
      return load ? ([name, ((await load()) as { default: Component }).default] as const) : null;
    }),
  );
  Object.assign(component, { components: Object.fromEntries(components.filter((entry) => entry !== null)) });
  if (scopeId) Object.assign(component, { __scopeId: scopeId });
  return { component, css };
}

/** A compile error as one line, with where it is when the compiler says (`3:14 Element is missing end tag.`). */
export function describe(error: unknown): string {
  const message = error instanceof Error ? error.message : String(error);
  const loc = (error as { loc?: { start?: { line: number; column: number } } } | null)?.loc?.start;
  return loc ? `${loc.line}:${loc.column} ${message}` : message;
}
