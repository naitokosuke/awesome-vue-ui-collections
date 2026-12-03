import type { LibraryMeta } from "../types.ts";

// Component styles are injected at runtime by its CSS-in-JS (hashed `<style data-css-hash>` in
// <head>) and scoped as they arrive (see index.ts); reset.css is left out, so there's no CSS file.
export const meta: LibraryMeta = {
  id: "ant-design-vue",
  name: "Ant Design Vue",
  docs: "https://antdv.com/",
  package: "ant-design-vue",
  kind: "styled",
  order: 14,
  components: {
    button: { name: "AButton", docs: "https://antdv.com/components/button" },
    input: { name: "AInput", docs: "https://antdv.com/components/input" },
    select: { name: "ASelect", docs: "https://antdv.com/components/select" },
    switch: { name: "ASwitch", docs: "https://antdv.com/components/switch" },
    dialog: { name: "AModal", docs: "https://antdv.com/components/modal" },
  },
  cssMatch: [],
};
