import { defineHead } from "void";

// Rendered in the browser only, like the other pages.
export const ssr = false;

export const head = defineHead(() => ({
  title: "Result",
  meta: [{ name: "robots", content: "noindex" }],
}));
