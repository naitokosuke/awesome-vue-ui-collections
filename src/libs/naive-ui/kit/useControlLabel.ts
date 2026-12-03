import { type ComponentPublicInstance, type ShallowRef, watchEffect } from "vue";

/**
 * Names the focusable element inside a Naive component that takes no attrs for it (NSelect's
 * selection, NDatePicker's input): their attrs land on a wrapper.
 */
export function useControlLabel(
  component: Readonly<ShallowRef<ComponentPublicInstance | null>>,
  selector: string,
  label: () => string,
) {
  watchEffect(
    () => {
      const root = component.value?.$el as Element | undefined;
      root?.querySelector(selector)?.setAttribute("aria-label", label());
    },
    { flush: "post" },
  );
}
