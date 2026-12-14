import type { LibraryMeta } from "../types.ts";

// Headless: @hamur/ui-vue, a Vue port of Base UI, ships no CSS. The plain look lives in Demos.vue.
export const meta: LibraryMeta = {
  id: "hamur",
  name: "Hamur",
  docs: "https://hamur.dev/",
  package: "@hamur/ui-vue",
  kind: "headless",
  order: 6,
  components: {
    button: { name: "Button", docs: "https://hamur.dev/docs/button?framework=vue" },
    // Field.Control inside a Field (which gives it the label).
    input: { name: "Field", docs: "https://hamur.dev/docs/field?framework=vue" },
    select: { name: "Select", docs: "https://hamur.dev/docs/select?framework=vue" },
    switch: { name: "Switch", docs: "https://hamur.dev/docs/switch?framework=vue" },
    dialog: { name: "Dialog", docs: "https://hamur.dev/docs/dialog?framework=vue" },
  },
  cssMatch: [],
  // Not a Hamur attribute: the shared headless theme switches on it.
  darkAttrs: { "data-theme": "dark" },
};
