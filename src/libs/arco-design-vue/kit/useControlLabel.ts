import { type ShallowRef, watchEffect } from "vue";

/**
 * Names the element matching `selector` inside `root`, for Arco components that take no attrs for
 * it (ASelect's input, AProgress's progressbar): their attrs land on a wrapper.
 */
export function useControlLabel(root: Readonly<ShallowRef<Element | null>>, selector: string, label: () => string) {
  watchEffect(() => root.value?.querySelector(selector)?.setAttribute("aria-label", label()), { flush: "post" });
}
