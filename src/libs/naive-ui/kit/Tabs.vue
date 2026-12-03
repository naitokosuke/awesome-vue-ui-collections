<script setup lang="ts">
import type { KitTabsEmits, KitTabsProps } from "../../../workspace/kit";

defineProps<KitTabsProps>();
const emit = defineEmits<KitTabsEmits>();
</script>

<template>
  <n-tabs
    :value="modelValue"
    type="line"
    :aria-label="ariaLabel"
    @update:value="emit('update:modelValue', String($event))"
  >
    <n-tab v-for="item in items" :key="item.value" :name="item.value">{{ item.label }}</n-tab>
  </n-tabs>
</template>
