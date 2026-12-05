import { defineConfig } from "void/config";

// The prebuilt pages, their assets and their link preview images (og/, drawn at build time by
// build/og-images.ts), with no worker: unknown URLs get a plain 404, not index.html.
export default defineConfig({
  inference: { appType: "static", build: "vp run build", outputDir: "dist" },
  routing: { notFound: "none" },
});
