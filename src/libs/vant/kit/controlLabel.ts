import type { Directive } from "vue";

/**
 * Vant's Field puts attributes on its cell, never on its <input> (which it only names from a
 * visible `label`): `v-control-label="name"` names the <input> / <textarea> inside instead.
 */
export const vControlLabel: Directive<HTMLElement, string> = (el, { value }) => {
  el.querySelector("input, textarea")?.setAttribute("aria-label", value);
};
