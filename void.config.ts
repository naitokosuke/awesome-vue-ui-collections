import { defineConfig } from "void/config";

// Every page in pages/ is prerendered as `<path>/index.html`, with no worker: unknown URLs get a plain 404.
export default defineConfig({
  output: "static",
  // The typecheck runs before the build here too, as in CI.
  inference: { build: "vp run build" },
  routing: { trailingSlash: true, notFound: "none" },
  head: {
    titleTemplate: "%s · awesome-vue-ui-collections",
    htmlAttrs: { lang: "en" },
    meta: [{ charset: "UTF-8" }, { name: "viewport", content: "width=device-width, initial-scale=1.0" }],
    link: [{ rel: "icon", href: "/favicon.svg", type: "image/svg+xml" }],
    script: [
      {
        // Never fade to a page whose app isn't rendered yet.
        innerHTML: `addEventListener("pagereveal", (event) => {
  if (!document.querySelector(".shell")) event.viewTransition?.skipTransition();
});`,
      },
    ],
  },
});
