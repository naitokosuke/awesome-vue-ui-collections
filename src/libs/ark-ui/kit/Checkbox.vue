<script setup lang="ts">
import { Checkbox } from "@ark-ui/vue";
import type { KitCheckboxEmits, KitCheckboxProps } from "../../../workspace/kit";

defineProps<KitCheckboxProps>();
const emit = defineEmits<KitCheckboxEmits>();
</script>

<!-- The hidden native input is the focusable control, so it carries the name. -->
<template>
  <Checkbox.Root
    class="ark-kit-checkbox"
    :checked="modelValue"
    @update:checked="emit('update:modelValue', $event === true)"
  >
    <Checkbox.Control class="hk-checkbox">
      <Checkbox.Indicator>✓</Checkbox.Indicator>
    </Checkbox.Control>
    <Checkbox.HiddenInput :aria-label="ariaLabel" />
  </Checkbox.Root>
</template>

<style>
[data-lib="ark-ui"] .ark-kit-checkbox {
  display: inline-flex;
}

[data-lib="ark-ui"] .ark-kit-checkbox:has(:focus-visible) .hk-checkbox {
  outline: 2px solid var(--hl-focus);
  outline-offset: 1px;
}
</style>
