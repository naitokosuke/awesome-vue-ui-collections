import { existsSync, readdirSync, readFileSync, realpathSync } from "node:fs";
import { dirname, join, resolve as resolvePath } from "node:path";
import type { Plugin } from "vite-plus";

/** A package the site ships, with its license as its own package says. */
export interface PackageLicense {
  name: string;
  version: string;
  /** Its `license` field (`MIT`, `Apache-2.0`, `SEE LICENSE IN …`), or `UNKNOWN` when it has none. */
  license: string;
  /** Its license file, as written; null when it ships none. */
  text: string | null;
  /** Its repository's web address, when it gives one. */
  repository: string | null;
}

interface Manifest {
  name: string;
  version: string;
  license?: string | { type?: string };
  licenses?: { type?: string }[];
  repository?: string | { url?: string };
  dependencies?: Record<string, string>;
  optionalDependencies?: Record<string, string>;
}

/** Where `name` resolves from `from`, as Node finds it: the nearest `node_modules/<name>`, real path (pnpm links them). */
function resolve(name: string, from: string): string | null {
  for (let dir = from; ; dir = dirname(dir)) {
    if (!dir.endsWith("/node_modules")) {
      const candidate = join(dir, "node_modules", name, "package.json");
      if (existsSync(candidate)) return dirname(realpathSync(candidate));
    }
    if (dirname(dir) === dir) return null;
  }
}

const licenseOf = (manifest: Manifest) =>
  (typeof manifest.license === "string" ? manifest.license : manifest.license?.type) ??
  manifest.licenses?.map((license) => license.type).join(" OR ") ??
  "UNKNOWN";

/** `git+https://github.com/x/y.git`, `github:x/y` or `x/y` → `https://github.com/x/y`. */
function repositoryOf(manifest: Manifest): string | null {
  const raw = typeof manifest.repository === "string" ? manifest.repository : manifest.repository?.url;
  if (!raw) return null;
  if (/^[\w.-]+\/[\w.-]+$/.test(raw)) return `https://github.com/${raw}`;
  const url = raw
    .replace(/^github:/, "https://github.com/")
    .replace(/^git\+/, "")
    .replace(/^git:\/\//, "https://")
    .replace(/^ssh:\/\/git@/, "https://")
    .replace(/^git@([^:]+):/, "https://$1/")
    .replace(/\.git$/, "");
  return url.startsWith("https://") ? url : null;
}

function textOf(dir: string): string | null {
  const file = readdirSync(dir)
    .filter((entry) => /^(licen[cs]e|copying)(\.|-|$)/i.test(entry))
    .sort()[0];
  return file ? readFileSync(join(dir, file), "utf8").trim() : null;
}

function describe(dir: string): PackageLicense {
  const manifest = JSON.parse(readFileSync(join(dir, "package.json"), "utf8")) as Manifest;
  return {
    name: manifest.name,
    version: manifest.version,
    license: licenseOf(manifest),
    text: textOf(dir),
    repository: repositoryOf(manifest),
  };
}

/** By name, then version, one entry per name and version. */
function list(dirs: Iterable<string>): PackageLicense[] {
  const packages = new Map<string, PackageLicense>();
  for (const dir of dirs) {
    const pkg = describe(dir);
    packages.set(`${pkg.name}@${pkg.version}`, pkg);
  }
  return [...packages.values()].sort((a, b) => a.name.localeCompare(b.name) || a.version.localeCompare(b.version));
}

/** The package a file in `node_modules` belongs to: the nearest folder up with a named, versioned package.json. */
function packageDirOf(file: string): string | null {
  for (let dir = dirname(file); dir.includes("/node_modules/"); dir = dirname(dir)) {
    const manifest = join(dir, "package.json");
    if (!existsSync(manifest)) continue;
    const { name, version } = JSON.parse(readFileSync(manifest, "utf8")) as Partial<Manifest>;
    if (name && version) return dir;
  }
  return null;
}

/**
 * In dev, without a bundle: the app's `dependencies` and theirs, all the way down (optional ones
 * too, when installed). That's more than ships (build tools come along), so the build lists what it bundled instead.
 */
function dependencyDirs(root: string): Set<string> {
  const dirs = new Set<string>();
  const visit = (dir: string) => {
    const manifest = JSON.parse(readFileSync(join(dir, "package.json"), "utf8")) as Manifest;
    for (const name of Object.keys({ ...manifest.dependencies, ...manifest.optionalDependencies })) {
      const found = resolve(name, dir);
      if (!found || dirs.has(found)) continue;
      dirs.add(found);
      visit(found);
    }
  };
  visit(root);
  return dirs;
}

/** The installed dependency tree's licenses, as the dev server lists them. */
export const installedLicenses = (root: string) => list(dependencyDirs(root));

const FILE = "licenses.json";

/**
 * `/licenses.json`, for the licenses page: every package the site ships, with its license. The
 * build writes it from the modules it bundled (scripts, styles and their fonts' CSS, every page
 * and the code page's frame), each traced to its package in `node_modules`, so it follows the
 * dependencies as they change. The dev server answers with the installed dependency tree.
 */
export function licenses(): Plugin {
  let root = process.cwd();
  return {
    name: "licenses",
    // What the browser loads: the worker that prerenders the pages ships nothing.
    applyToEnvironment: (environment) => environment.name === "client",
    configResolved(config) {
      root = config.root;
    },
    configureServer(server) {
      server.middlewares.use(`/${FILE}`, (_req, res) => {
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(installedLicenses(root)));
      });
    },
    generateBundle(_options, bundle) {
      // The modules bundled, and the files emitted as they are (fonts a stylesheet `@import`s, which
      // never become modules).
      const files = [
        ...this.getModuleIds(),
        ...Object.values(bundle).flatMap((output) =>
          output.type === "asset" ? output.originalFileNames.map((name) => resolvePath(root, name)) : [],
        ),
      ];
      const dirs = new Set<string>();
      for (const id of files) {
        const file = id.replace(/^\0/, "").replace(/\?.*$/, "");
        if (!file.includes("/node_modules/")) continue;
        const dir = packageDirOf(file);
        if (dir) dirs.add(dir);
      }
      this.emitFile({ type: "asset", fileName: FILE, source: JSON.stringify(list(dirs)) });
    },
  };
}
