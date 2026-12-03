<script setup lang="ts">
import type { KitTabsEmits, KitTabsProps } from "../../../workspace/kit";

defineProps<KitTabsProps>();
const emit = defineEmits<KitTabsEmits>();
</script>

<!-- No tabs in Inspira UI: native tab buttons as pills, the selected one in the primary color. -->
<template>
  <div role="tablist" :aria-label="ariaLabel" class="bg-muted flex w-fit gap-1 rounded-full p-1">
    <button
      v-for="item in items"
      :key="item.value"
      type="button"
      role="tab"
      :aria-selected="item.value === modelValue"
      class="focus-visible:ring-ring rounded-full px-4 py-1 text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:outline-none"
      :class="
        item.value === modelValue ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
      "
      @click="emit('update:modelValue', item.value)"
    >
      {{ item.label }}
    </button>
  </div>
</template>
