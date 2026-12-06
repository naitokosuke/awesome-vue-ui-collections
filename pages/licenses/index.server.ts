import { defineHead } from "void";

// Rendered in the browser only, like the other pages: it reads the color mode from localStorage.
export const ssr = false;

export const head = defineHead(() => ({
  title: "Licenses",
  meta: [{ name: "description", content: "The licenses of the packages and copied-in components this site ships." }],
}));
