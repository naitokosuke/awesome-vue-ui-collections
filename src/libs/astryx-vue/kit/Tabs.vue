<script setup lang="ts">
import { Tab, TabList } from "@astryx-vue/core/TabList";
import type { KitTabsEmits, KitTabsProps } from "../../../workspace/kit";

defineProps<KitTabsProps>();
const emit = defineEmits<KitTabsEmits>();
</script>

<template>
  <TabList
    :value="modelValue"
    role="tablist"
    :aria-label="ariaLabel"
    has-divider
    @update:value="emit('update:modelValue', $event)"
  >
    <Tab v-for="item in items" :key="item.value" :value="item.value" :label="item.label" />
  </TabList>
</template>
