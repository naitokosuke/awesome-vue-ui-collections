<script setup lang="ts">
import { IInput } from "../ui/input";
import type { KitDateInputEmits, KitDateInputProps } from "../../../workspace/kit";

defineProps<KitDateInputProps>();
const emit = defineEmits<KitDateInputEmits>();
</script>

<!-- No date picker in Inspira UI: IInput as a native date input. -->
<template>
  <IInput
    type="date"
    :model-value
    :aria-label="ariaLabel"
    class="h-9"
    container-class="w-full"
    @update:model-value="emit('update:modelValue', String($event))"
  />
</template>
