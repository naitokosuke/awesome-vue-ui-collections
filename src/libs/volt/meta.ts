import type { LibraryMeta } from "../types.ts";

export const meta: LibraryMeta = {
  id: "volt",
  name: "Volt",
  docs: "https://volt.primevue.org/",
  // Components are copied into the project (./ui, from primefaces/primevue `apps/volt/volt`) on top of
  // PrimeVue 4 (MIT) in unstyled mode; `volt-vue` is the CLI that adds them, so its npm stats stand in
  // for the library's. Its npm entry has no `repository`.
  package: "volt-vue",
  repository: "primefaces/primevue",
  kind: "copy-paste",
  order: 2,
  components: {
    button: { name: "Button", docs: "https://volt.primevue.org/button" },
    input: { name: "InputText", docs: "https://volt.primevue.org/inputtext" },
    select: { name: "Select", docs: "https://volt.primevue.org/select" },
    switch: { name: "ToggleSwitch", docs: "https://volt.primevue.org/toggleswitch" },
    dialog: { name: "Dialog", docs: "https://volt.primevue.org/dialog" },
  },
  // The Tailwind entry compiled by @tailwindcss/vite
  cssMatch: ["/src/libs/volt/style.css", "/src/libs/volt/ui/"],
  // The `.dark` token block in style.css and the `dark:` variant
  darkAttrs: { class: "dark" },
};
