<script setup lang="ts">
import { Suggestion } from "../ui/suggestion";
import type { KitTabsEmits, KitTabsProps } from "../../../workspace/kit";

defineProps<KitTabsProps>();
const emit = defineEmits<KitTabsEmits>();
</script>

<!-- No tabs in AI Elements: a row of its Suggestion chips as a tab list, the selected one filled. -->
<template>
  <div role="tablist" :aria-label="ariaLabel" class="flex flex-wrap gap-2">
    <Suggestion
      v-for="item in items"
      :key="item.value"
      role="tab"
      :aria-selected="item.value === modelValue"
      :suggestion="item.label"
      :variant="item.value === modelValue ? 'default' : 'outline'"
      @click="emit('update:modelValue', item.value)"
    />
  </div>
</template>
