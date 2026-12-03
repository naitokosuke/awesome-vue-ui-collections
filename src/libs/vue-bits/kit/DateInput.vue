<script setup lang="ts">
import type { KitDateInputEmits, KitDateInputProps } from "../../../workspace/kit";

defineProps<KitDateInputProps>();
const emit = defineEmits<KitDateInputEmits>();
</script>

<!-- No date picker in Vue Bits: a native date input, like the native select. -->
<template>
  <input
    class="h-9 w-full rounded-[12px] border border-zinc-300 bg-transparent px-3 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 dark:border-zinc-700 dark:bg-zinc-900"
    type="date"
    :value="modelValue"
    :aria-label="ariaLabel"
    @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
  />
</template>
