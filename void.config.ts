import { globSync } from "node:fs";
import { basename, dirname } from "node:path";
import { defineConfig } from "void/config";

const examples = globSync("src/workspace/examples/*/meta.ts").map((file) => basename(dirname(file)));

// Five prebuilt pages and their assets, plus a worker that draws each page's link preview image
// (routes/og): unknown URLs get a plain 404, not index.html.
export default defineConfig({
  inference: { appType: "void", build: "vp run build" },
  routing: {
    notFound: "none",
    // An image changes only with a deploy, which clears the cache: render each one once.
    revalidate: { "/og/*": 31536000 },
    // The pages' and the examples' images are ready before anyone shares a link; a library's
    // build of an example (144 of them) is drawn on its first request.
    prerender: [
      "/og/index.png",
      "/og/libraries.png",
      "/og/examples.png",
      "/og/code.png",
      ...examples.map((id) => `/og/examples/${id}.png`),
    ],
  },
});
