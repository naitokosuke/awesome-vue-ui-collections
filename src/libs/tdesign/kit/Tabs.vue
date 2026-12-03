<script setup lang="ts">
import type { KitTabsEmits, KitTabsProps } from "../../../workspace/kit";

defineProps<KitTabsProps>();
const emit = defineEmits<KitTabsEmits>();
</script>

<template>
  <t-tabs :value="modelValue" :aria-label="ariaLabel" @change="emit('update:modelValue', String($event))">
    <t-tab-panel v-for="item in items" :key="item.value" :value="item.value" :label="item.label" />
  </t-tabs>
</template>
