<script setup lang="ts">
import { Tabs } from "akaza-ui";
import type { KitTabsEmits, KitTabsProps } from "../../../workspace/kit";

defineProps<KitTabsProps>();
const emit = defineEmits<KitTabsEmits>();
</script>

<!-- No panel slots: the workspace renders the selected view itself. -->
<template>
  <Tabs
    :model-value
    :items
    :aria-label="ariaLabel"
    :ui="{ list: 'hk-tablist', tab: 'hk-tab' }"
    @update:model-value="emit('update:modelValue', $event)"
  />
</template>
