<script setup lang="ts">
import type { KitTextInputEmits, KitTextInputProps } from "../../../workspace/kit";

defineProps<KitTextInputProps>();
const emit = defineEmits<KitTextInputEmits>();
</script>

<!-- nxui's only inputs are a number scrubber and the email field inside AuthModal: a native input in the latter's look. -->
<template>
  <input
    class="h-9 w-full rounded-full border border-zinc-200 bg-zinc-50 px-4 text-sm outline-none transition-all focus:border-zinc-900 focus:bg-white focus:ring-1 focus:ring-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/50 dark:focus:border-zinc-100 dark:focus:bg-zinc-900 dark:focus:ring-zinc-100"
    type="text"
    :value="modelValue"
    :placeholder
    :aria-label="ariaLabel"
    @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    @keydown.enter="emit('submit')"
  />
</template>
