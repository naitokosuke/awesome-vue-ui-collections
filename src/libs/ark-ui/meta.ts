import type { LibraryMeta } from "../types.ts";

// Headless: @ark-ui/vue ships no CSS. The plain look lives in Demos.vue.
export const meta: LibraryMeta = {
  id: "ark-ui",
  name: "Ark UI",
  docs: "https://ark-ui.com/",
  package: "@ark-ui/vue",
  kind: "headless",
  order: 7,
  components: {
    // Ark has no Button primitive; the demo uses a plain element.
    button: { name: "native <button>" },
    input: { name: "Field", docs: "https://ark-ui.com/docs/components/field" },
    select: { name: "Select", docs: "https://ark-ui.com/docs/components/select" },
    switch: { name: "Switch", docs: "https://ark-ui.com/docs/components/switch" },
    dialog: { name: "Dialog", docs: "https://ark-ui.com/docs/components/dialog" },
  },
  cssMatch: [],
  // Demos.vue switches its own neutral tokens on this attribute
  darkAttrs: { "data-theme": "dark" },
};
