<script setup lang="ts">
import type { KitTabsEmits, KitTabsProps } from "../../../workspace/kit";

defineProps<KitTabsProps>();
const emit = defineEmits<KitTabsEmits>();
</script>

<template>
  <v-tabs
    :model-value
    :aria-label="ariaLabel"
    color="primary"
    density="compact"
    @update:model-value="emit('update:modelValue', String($event))"
  >
    <v-tab v-for="item in items" :key="item.value" :value="item.value">{{ item.label }}</v-tab>
  </v-tabs>
</template>
