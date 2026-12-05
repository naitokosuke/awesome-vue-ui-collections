import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { Plugin } from "vite-plus";

/**
 * The examples page is one app (examples/index.html) with routes under `/examples/` (Vue Router).
 * The site is static with no fallback, so every route gets a copy of that HTML at its own path
 * when building, and the dev server answers those paths with it.
 *
 * @param routes Paths under `/examples/`, without slashes around them, e.g. `todos` or `todos/vuetify`.
 * @param rewrite Makes a route's copy its own (its title and link preview), given its path, e.g. `/examples/todos/`.
 */
export function exampleRoutes(routes: string[], rewrite: (html: string, path: string) => string): Plugin {
  return {
    name: "example-routes",
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const path = req.url?.split("?")[0];
        if (path && routes.some((route) => path === `/examples/${route}/` || path === `/examples/${route}`)) {
          req.url = "/examples/index.html";
        }
        next();
      });
    },
    writeBundle({ dir }) {
      // The pages are in the client's output only, not the worker's (voidPlugin).
      if (!dir || this.environment.name !== "client") return;
      const html = readFileSync(join(dir, "examples/index.html"), "utf8");
      for (const route of routes) {
        mkdirSync(join(dir, "examples", route), { recursive: true });
        writeFileSync(join(dir, "examples", route, "index.html"), rewrite(html, `/examples/${route}/`));
      }
    },
  };
}
