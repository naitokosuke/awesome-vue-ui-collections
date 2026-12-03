<script setup lang="ts">
import type { KitTabsEmits, KitTabsProps } from "../../../workspace/kit";

defineProps<KitTabsProps>();
const emit = defineEmits<KitTabsEmits>();
</script>

<template>
  <a-tabs :active-key="modelValue" :aria-label="ariaLabel" @change="emit('update:modelValue', String($event))">
    <a-tab-pane v-for="item in items" :key="item.value" :title="item.label" />
  </a-tabs>
</template>
