<script setup lang="ts">
import type { KitTabsEmits, KitTabsProps } from "../../../workspace/kit";

defineProps<KitTabsProps>();
const emit = defineEmits<KitTabsEmits>();
</script>

<!-- No tabs in nxui: native tab buttons as a segmented control in its zinc look. -->
<template>
  <div
    role="tablist"
    :aria-label="ariaLabel"
    class="flex w-fit gap-1 rounded-2xl border border-zinc-200 bg-zinc-100 p-1 dark:border-zinc-800 dark:bg-zinc-900"
  >
    <button
      v-for="item in items"
      :key="item.value"
      type="button"
      role="tab"
      :aria-selected="item.value === modelValue"
      class="rounded-xl px-4 py-1.5 text-sm font-medium transition-all focus-visible:ring-1 focus-visible:ring-zinc-900 focus-visible:outline-none active:scale-95 dark:focus-visible:ring-zinc-100"
      :class="item.value === modelValue
        ? 'bg-white text-zinc-900 shadow-[0_2px_8px_rgba(0,0,0,0.1)] dark:bg-zinc-800 dark:text-zinc-50'
        : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50'"
      @click="emit('update:modelValue', item.value)"
    >
      {{ item.label }}
    </button>
  </div>
</template>
