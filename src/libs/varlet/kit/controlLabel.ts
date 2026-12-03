import type { Directive } from "vue";

/**
 * Varlet's Checkbox and DateInput put attributes on a wrapper, not on their control:
 * `v-control-label="name"` names the <input> or role="checkbox" element inside instead.
 */
export const vControlLabel: Directive<HTMLElement, string> = (el, { value }) => {
  el.querySelector('input, [role="checkbox"]')?.setAttribute("aria-label", value);
};
