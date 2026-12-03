<script setup lang="ts">
import { Button } from "@vizejs/ui/button";
import type { KitButtonEmits, KitButtonProps, KitButtonSlots } from "../../../workspace/kit";

const { variant = "secondary" } = defineProps<KitButtonProps>();
const emit = defineEmits<KitButtonEmits>();
defineSlots<KitButtonSlots>();
</script>

<!-- The data-variant attribute overrides Vize's own (solid / outline / quiet): the shared look keys on it. -->
<template>
  <Button
    class="hk-control hk-button vz-kit-button"
    :data-variant="variant"
    :disabled
    :aria-label="ariaLabel"
    @press="emit('click')"
  >
    <slot />
  </Button>
</template>

<style>
/* component-button.css (loaded by the adapter) adds a shadow and a press motion the shared look doesn't have. */
[data-lib="vize-ui"] .vz-kit-button {
  box-shadow: none;
  font-weight: inherit;
  scale: none;
  translate: none;
}
</style>
