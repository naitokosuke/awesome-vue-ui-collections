<script setup lang="ts">
import type { KitTextareaEmits, KitTextareaProps } from "../../../workspace/kit";

defineProps<KitTextareaProps>();
const emit = defineEmits<KitTextareaEmits>();
</script>

<!-- No textarea in nxui: a native one in the look of AuthModal's email field. -->
<template>
  <textarea
    class="w-full rounded-2xl py-2 border border-zinc-200 bg-zinc-50 px-4 text-sm outline-none transition-all focus:border-zinc-900 focus:bg-white focus:ring-1 focus:ring-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/50 dark:focus:border-zinc-100 dark:focus:bg-zinc-900 dark:focus:ring-zinc-100"
    rows="3"
    :value="modelValue"
    :placeholder
    :aria-label="ariaLabel"
    @input="emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
  />
</template>
