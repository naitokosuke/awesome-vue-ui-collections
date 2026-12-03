<script setup lang="ts">
import type { KitTextareaEmits, KitTextareaProps } from "../../../workspace/kit";

defineProps<KitTextareaProps>();
const emit = defineEmits<KitTextareaEmits>();
</script>

<!-- No textarea in Vue Bits: a native one, like the native select. -->
<template>
  <textarea
    class="w-full rounded-[12px] py-2 border border-zinc-300 bg-transparent px-3 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 dark:border-zinc-700 dark:bg-zinc-900"
    rows="3"
    :value="modelValue"
    :placeholder
    :aria-label="ariaLabel"
    @input="emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
  />
</template>
