<script setup lang="ts">
import type { KitSelectEmits, KitSelectProps } from "../../../workspace/kit";

defineProps<KitSelectProps>();
const emit = defineEmits<KitSelectEmits>();
</script>

<!-- Vue Bits' only picker, OptionWheel, is a tall scroll wheel that doesn't fit a table row: a native select. -->
<template>
  <select
    class="h-9 w-full cursor-pointer rounded-[12px] border border-zinc-300 bg-transparent px-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 dark:border-zinc-700 dark:bg-zinc-900"
    :value="modelValue"
    :aria-label="ariaLabel"
    @change="emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
  >
    <option v-for="option in options" :key="option.value" :value="option.value">{{ option.label }}</option>
  </select>
</template>
