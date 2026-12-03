<script setup lang="ts">
import type { KitSelectEmits, KitSelectProps } from "../../../workspace/kit";

defineProps<KitSelectProps>();
const emit = defineEmits<KitSelectEmits>();
</script>

<!-- No select in Inspira UI: a native one in IInput's look. -->
<template>
  <select
    class="field h-9 w-full cursor-pointer rounded-md border-none bg-gray-50 px-2 text-sm text-black focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:outline-none dark:bg-zinc-800 dark:text-white dark:focus-visible:ring-neutral-600"
    :value="modelValue"
    :aria-label="ariaLabel"
    @change="emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
  >
    <option v-for="option in options" :key="option.value" :value="option.value">{{ option.label }}</option>
  </select>
</template>

<style scoped>
/* IInput's own shadow */
.field {
  box-shadow:
    0px 2px 3px -1px rgba(0, 0, 0, 0.1),
    0px 1px 0px 0px rgba(25, 28, 33, 0.02),
    0px 0px 0px 1px rgba(25, 28, 33, 0.08);
}
</style>
