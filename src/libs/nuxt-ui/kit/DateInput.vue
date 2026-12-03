<script setup lang="ts">
import type { KitDateInputEmits, KitDateInputProps } from "../../../workspace/kit";

defineProps<KitDateInputProps>();
const emit = defineEmits<KitDateInputEmits>();
</script>

<!-- UInputDate works on @internationalized/date values; UInput with a native date input keeps "YYYY-MM-DD". -->
<template>
  <UInput
    :model-value
    type="date"
    :aria-label="ariaLabel"
    class="w-full"
    @update:model-value="emit('update:modelValue', String($event))"
  />
</template>
