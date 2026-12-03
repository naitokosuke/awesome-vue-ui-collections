<script setup lang="ts">
import { Input } from "../ui/input";
import type { KitDateInputEmits, KitDateInputProps } from "../../../workspace/kit";

defineProps<KitDateInputProps>();
const emit = defineEmits<KitDateInputEmits>();
</script>

<!-- No date picker in AI Elements: its Input as a native date input. -->
<template>
  <Input
    class="h-8"
    type="date"
    :model-value
    :aria-label="ariaLabel"
    @update:model-value="emit('update:modelValue', String($event))"
  />
</template>
