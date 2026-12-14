<script setup lang="ts">
import { Checkbox } from "@hamur/ui-vue/checkbox";
import type { KitCheckboxEmits, KitCheckboxProps } from "../../kit";

defineProps<KitCheckboxProps>();
const emit = defineEmits<KitCheckboxEmits>();
</script>

<template>
  <Checkbox.Root
    class="hk-checkbox"
    :checked="modelValue"
    :aria-label="ariaLabel"
    @checked-change="emit('update:modelValue', $event)"
  >
    <Checkbox.Indicator>✓</Checkbox.Indicator>
  </Checkbox.Root>
</template>
