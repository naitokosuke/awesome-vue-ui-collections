import { defineConfig } from "void/config";

// Five prebuilt pages and their assets, plus a worker for the social preview images (routes/og):
// unknown URLs get a plain 404, not index.html.
export default defineConfig({
  inference: { appType: "void", build: "vp run build" },
  routing: { notFound: "none" },
});
