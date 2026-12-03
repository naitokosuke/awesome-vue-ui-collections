<script setup lang="ts">
import { OTabItem, OTabs } from "@oruga-ui/oruga-next";
import type { KitTabsEmits, KitTabsProps } from "../../../workspace/kit";

defineProps<KitTabsProps>();
const emit = defineEmits<KitTabsEmits>();
</script>

<template>
  <o-tabs :model-value :aria-label="ariaLabel" @update:model-value="emit('update:modelValue', String($event))">
    <o-tab-item v-for="item in items" :key="item.value" :value="item.value" :label="item.label" />
  </o-tabs>
</template>
