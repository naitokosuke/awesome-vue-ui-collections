import { globSync, statSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import ui from "@nuxt/ui/vite";
import { defineConfig } from "@vizejs/vite-plugin/vite-plus";
import { voidVue } from "@void/vue/plugin";
import { voidPlugin } from "void";
import Icons from "unplugin-icons/vite";
import VueRouter from "vue-router/vite";
import { lazyPlugins } from "vite-plus";
import { playwright } from "vite-plus/test/browser-playwright";
import { exampleRoutes } from "./build/example-routes.ts";
import { installedVersions } from "./build/installed-versions.ts";
import { licenses } from "./build/licenses.ts";
import { usageModules } from "./build/usage-modules.ts";
import { naiveUiPreflight } from "./build/naive-ui-preflight.ts";
import { npmStats } from "./build/npm-stats.ts";
import { scopeLibraryCss } from "./build/scope-library-css.ts";
import { ogImages } from "./build/og-images.ts";
import { socialTags, withSocialTags } from "./build/social-tags.ts";
import { socialCard, socialData } from "./src/social.ts";
import type { LibraryMeta } from "./src/libs/types.ts";
import type { ExampleMeta } from "./src/workspace/examples/types.ts";

// Node's ESM cache never evicts a module, so the mtime query makes a dev-server restart
// re-import an edited meta.ts instead of reusing the copy loaded at first start.
const metas: LibraryMeta[] = await Promise.all(
  globSync("src/libs/*/meta.ts").map(
    async (file) => (await import(`${pathToFileURL(file).href}?t=${statSync(file).mtimeMs}`)).meta,
  ),
);

/** The example apps (src/workspace/examples/<id>/meta.ts), for their routes. */
const examples: ExampleMeta[] = await Promise.all(
  globSync("src/workspace/examples/*/meta.ts").map(async (file) => (await import(pathToFileURL(file).href)).meta),
);

/** What each page's link preview says (src/social.ts); build/og-images.ts draws the images from the same. */
const social = socialData(metas, examples);
const socialCardOf = (path: string) => socialCard(path, social);

/** Components a library's CLI copied in (shadcn-vue, Inspira UI, …), kept as upstream wrote them. */
const vendored = "src/libs/*/ui/**";

/** Route types Vue Router generates from src/workspace/pages. */
const generated = "src/workspace/typed-router.d.ts";

/** Shared by Oxfmt (TS/JSON/CSS…) and Vize (`.vue`), so both write the same style. */
const style = {
  printWidth: 120,
  semi: true,
  singleQuote: false,
  quoteProps: "consistent",
  trailingComma: "all",
} as const;

// Vize's Vite+ helper adds its Vue compiler plugin and splits the work with Vite+'s own tools:
// `.vue` files are formatted by Vize (Oxfmt skips them) and linted by Vize's Patina alongside
// Oxlint, with Oxlint's overlapping `vue/*` rules turned off. `vp run check` runs all of it.
// Types are checked by tsrs (`vp run typecheck`, below) rather than `vize check`.
export default defineConfig({
  // Nuxt UI ships its components as `.vue` files, so node_modules isn't excluded.
  compiler: { exclude: [] },
  typecheck: false,
  lint: {
    vue: {
      preset: "happy-path",
      // Also check how components relate: provide/inject, reactivity passed between files, races.
      crossFile: true,
      rules: {
        // Flags component props such as `<n-space align>` as deprecated HTML attributes.
        "html/deprecated-attr": "off",
        // Asks to destructure a bare `defineProps<…>()` whose props are only read in the template.
        "script/define-props-destructuring": "off",
      },
    },
    ignorePatterns: ["dist/**", vendored, generated],
  },
  fmt: {
    ...style,
    vue: style,
    ignorePatterns: ["dist/**", "pnpm-lock.yaml", vendored, generated],
  },
  run: {
    tasks: {
      // tsrs reads `.vue` files through the content mapper in tsconfig.json (`contentMappers`), which runs Vize.
      typecheck: { command: "tsrs --noEmit --fast --runExternalCode -p tsconfig.json", cache: false },
      build: { command: "vp run typecheck && vp build", cache: false },
    },
  },
  plugins: lazyPlugins(() => [
    // The pages in pages/, prerendered by `output: "static"` (void.config.ts). Vize compiles their `.vue`
    // files: `withVue()` drops the `@vitejs/plugin-vue` that `voidVue()` bundles.
    voidPlugin(),
    voidVue(),
    // File-based routes for the examples page (src/workspace/pages), with the experimental resolver and
    // param parsers (src/workspace/params), so `/examples/<example>/<lib>/` only matches real examples and libraries.
    VueRouter({
      routesFolder: "src/workspace/pages",
      dts: "src/workspace/typed-router.d.ts",
      caseSensitive: true,
      trailingSlash: "always",
      experimental: { paramParsers: { dir: "src/workspace/params" } },
    }),
    exampleRoutes(
      examples.flatMap((example) => [
        example.id,
        ...metas.filter((meta) => !meta.withoutDemos).map((meta) => `${example.id}/${meta.id}`),
      ]),
      (html, path) => {
        const card = socialCardOf(path);
        return card ? withSocialTags(html, card) : html;
      },
    ),
    // Each page's title and link preview tags, and the preview images, from the same list (src/social.ts).
    socialTags(socialCardOf),
    // Tests build the site for its CSS only: drawing 154 images there would only slow them down.
    ...(process.env.VITEST ? [] : [ogImages(social)]),
    // Iconify icons as Vue components (`~icons/<set>/<name>`), inlined at build time.
    Icons({ compiler: "vue3" }),
    // Nuxt UI (Tailwind CSS v4 + auto-imported `U*` components). Its CSS is scoped like any other library.
    ui({ colorMode: false, router: false, dts: false, autoImport: false }),
    naiveUiPreflight(),
    scopeLibraryCss(metas.map(({ id, cssMatch }) => ({ id, match: cssMatch }))),
    // Tests don't hit the npm registry: every package's stats are missing, as if the fetch had failed.
    npmStats(process.env.VITEST ? [] : metas.flatMap((meta) => meta.package ?? [])),
    installedVersions(metas.flatMap((meta) => meta.package ?? [])),
    // Every shipped package's license, for the licenses page.
    licenses(),
    // The packages the code page's usage files import, for compiling them in the browser.
    usageModules(),
    {
      // The pages' view transition snapshots the first frame, which must have the app in it. Added
      // here because the build rewrites the entry's <script> and drops the attribute.
      name: "render-blocking-entry",
      transformIndexHtml: {
        order: "post",
        handler: (html) => html.replaceAll('<script type="module"', '<script type="module" blocking="render"'),
      },
    },
    {
      // `metas` is read once at startup (CSS scoping, npm stats), so adding, editing or
      // removing a library's meta.ts needs a dev-server restart (which re-reads them) to take effect.
      name: "restart-on-library-meta-change",
      configureServer(server) {
        server.watcher.add("src/libs/*/meta.ts");
        server.watcher.on("all", (event, file) => {
          if (event !== "addDir" && event !== "unlinkDir" && /[/\\]src[/\\]libs[/\\][^/\\]+[/\\]meta\.ts$/.test(file)) {
            server.restart();
          }
        });
      },
    },
  ]),
  define: {
    // Inspira UI's components are written for Nuxt and gate browser-only code on this flag.
    "import.meta.client": "true",
  },
  optimizeDeps: {
    // Adapters are lazy-loaded; scan them up front so the dev server doesn't
    // re-optimize mid-load and end up with two copies of Vue.
    entries: [
      "index.html",
      "examples/index.html",
      "code/index.html",
      "code/frame.html",
      "src/libs/*/index.ts",
      "src/libs/*/kit/index.ts",
      "src/workspace/examples/*/index.vue",
    ],
    // The browser test's import, which the entries above don't reach. On a cold cache (CI), its late discovery
    // re-optimized while the libraries were loading, so they got a second copy of Vue and never unmounted.
    include: ["vite-plus/test/browser"],
    // A pre-bundled copy of Vitest's API wouldn't share the browser runner's state.
    exclude: ["vite-plus/test"],
  },
  css: {
    transformer: "lightningcss",
  },
  // The pages: the comparison (index.html), the list of libraries (libraries/index.html), the
  // examples, the workspace built from each library's kit (examples/index.html), the code page
  // (code/). The licenses page is a Void page (pages/licenses/). Set on the client environment only:
  // Void's worker environment has its own entry.
  environments: {
    client: {
      build: {
        rolldownOptions: {
          input: Object.fromEntries(
            ["index.html", "libraries/index.html", "examples/index.html", "code/index.html", "code/frame.html"].map(
              (page) => [page.replace(/\.html$/, ""), fileURLToPath(new URL(page, import.meta.url))],
            ),
          ),
        },
      },
    },
  },
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: "unit",
          include: ["{build,src}/**/*.test.ts"],
          exclude: [
            "src/Shell.test.ts",
            "src/LibraryList.test.ts",
            "src/workspace/**/*.browser.test.ts",
            "build/production-css.test.ts",
          ],
          // Without a backing file, Node's localStorage only warns; store.ts copes with none at all.
          execArgv: ["--no-experimental-webstorage"],
        },
      },
      {
        extends: true,
        test: {
          // Builds the site for production, so it checks what is actually shipped.
          name: "build",
          include: ["build/production-css.test.ts"],
          hookTimeout: 300_000,
        },
      },
      {
        extends: true,
        test: {
          name: "browser",
          include: ["src/Shell.test.ts", "src/LibraryList.test.ts", "src/workspace/**/*.browser.test.ts"],
          // In a real browser: what's tested is how every library's CSS and DOM side effects play out on one page.
          browser: {
            enabled: true,
            provider: playwright(),
            headless: true,
            instances: [{ browser: "chromium" }],
          },
          // Loading every library on a cold dev server takes a while.
          testTimeout: 120_000,
          hookTimeout: 120_000,
        },
      },
    ],
  },
}).withVue({
  entries: [
    {
      // Vize lints vendored components but can't skip them entirely; what it flags there is upstream's
      // to fix (Inspira UI's <div> inside <button>, Vue Bits' mouse-only handlers, unscoped styles, …).
      files: [vendored],
      linter: {
        rules: {
          "vue/permitted-contents": "off",
          "vue/attribute-order": "off",
          "vue/require-scoped-style": "off",
          "a11y/click-events-have-key-events": "off",
          "a11y/form-control-has-label": "off",
          "a11y/interactive-supports-focus": "off",
          "a11y/mouse-events-have-key-events": "off",
          "a11y/no-static-element-interactions": "off",
          // Cross-file: props read once as initial values (`defaultValue`, `defaultSelected`) on
          // purpose, state set after an await, and browser APIs in components that never run on a server.
          "croquis/cf/value-extraction-breaks-reactivity": "off",
          "croquis/cf/async-boundary": "off",
          "croquis/cf/browser-api-ssr": "off",
        },
      },
    },
    {
      // Headless demos style elements that never get the scoped attribute (portalled roots, v0's
      // fragment roots, Akaza UI's `ui` classes, UI SDK's top-layer popups, Ark UI's teleported positioners); those rules are written under `[data-lib]` by hand instead (see each file).
      files: [
        "src/libs/reka-ui/Demos.vue",
        "src/libs/vuetify0/Demos.vue",
        "src/libs/akaza-ui/Demos.vue",
        "src/libs/ui-sdk/Demos.vue",
        // Workspace kits (src/workspace/kit.ts) style their teleported popups the same way.
        "src/libs/*/kit/**",
      ],
      linter: { rules: { "vue/require-scoped-style": "off" } },
    },
    {
      // Every href is built from meta.ts, a usage refs.ts, a GitHub slug matched by build/npm-stats.ts,
      // a package's repository made an https URL by build/licenses.ts, or the base URL; none is user input.
      files: [
        "src/Shell.vue",
        "src/LibraryLinks.vue",
        "src/LibraryList.vue",
        "src/LicenseList.vue",
        "src/TopBar.vue",
        "src/code/LibraryPane.vue",
        "src/code/Implementation.vue",
      ],
      linter: { rules: { "vue/no-unsafe-url": "off" } },
    },
  ],
});
