<script setup lang="ts">
import type { KitTabsEmits, KitTabsProps } from "../../../workspace/kit";

defineProps<KitTabsProps>();
const emit = defineEmits<KitTabsEmits>();
</script>

<template>
  <var-tabs :active="modelValue" :aria-label="ariaLabel" @update:active="emit('update:modelValue', String($event))">
    <var-tab v-for="item in items" :key="item.value" :name="item.value">{{ item.label }}</var-tab>
  </var-tabs>
</template>
