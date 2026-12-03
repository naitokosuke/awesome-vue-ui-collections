<script setup lang="ts">
import { Checkbox } from "@vuetify/v0";
import type { KitCheckboxEmits, KitCheckboxProps } from "../../../workspace/kit";

defineProps<KitCheckboxProps>();
const emit = defineEmits<KitCheckboxEmits>();
</script>

<!-- label: v0 overwrites a plain aria-label attribute with this prop. -->
<template>
  <Checkbox.Root
    class="hk-checkbox"
    :model-value
    :label="ariaLabel"
    @update:model-value="emit('update:modelValue', $event === true)"
  >
    <Checkbox.Indicator>✓</Checkbox.Indicator>
  </Checkbox.Root>
</template>
