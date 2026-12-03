<script setup lang="ts">
import { Input } from "../ui/input";
import type { KitDateInputEmits, KitDateInputProps } from "../../../workspace/kit";

defineProps<KitDateInputProps>();
const emit = defineEmits<KitDateInputEmits>();
</script>

<!-- shadcn-vue's Date Picker is a recipe (Popover + Calendar), not a component; its Input with a native date input is. -->
<template>
  <Input
    :model-value
    type="date"
    :aria-label="ariaLabel"
    @update:model-value="emit('update:modelValue', String($event))"
  />
</template>
