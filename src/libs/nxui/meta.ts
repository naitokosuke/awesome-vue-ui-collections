import type { LibraryMeta } from "../types.ts";

export const meta: LibraryMeta = {
  id: "nxui",
  name: "nxui",
  docs: "https://nxui.geoql.in/",
  // Not on npm: components are copied from its registry (nxui.geoql.in/r) with the shadcn-vue CLI.
  // The `nxui` npm package is an unrelated library from 2017, so there are no npm stats.
  repository: "vinayakkulkarni/nxui",
  kind: "fancy",
  order: 2,
  components: {
    button: { name: "ShimmerButton", docs: "https://nxui.geoql.in/docs/buttons/shimmer-button" },
    input: { name: "ScrubInput", docs: "https://nxui.geoql.in/docs/components/scrub-input" },
    select: { name: "GlideSelect", docs: "https://nxui.geoql.in/docs/components/glide-select" },
    switch: { name: "SquishSwitch", docs: "https://nxui.geoql.in/docs/components/squish-switch" },
    dialog: { name: "AuthModal", docs: "https://nxui.geoql.in/docs/components/auth-modal" },
  },
  // The Tailwind entry compiled by @tailwindcss/vite
  cssMatch: ["/src/libs/nxui/style.css"],
  // The `dark:` variant (see style.css)
  darkAttrs: { class: "dark" },
};
