import type { Directive } from "vue";

/**
 * TDesign puts attributes it doesn't know on a component's wrapper, never on its native control:
 * `v-control-label="name"` names the <input> / <textarea> inside instead.
 */
export const vControlLabel: Directive<HTMLElement, string> = (el, { value }) => {
  el.querySelector("input, textarea")?.setAttribute("aria-label", value);
};
