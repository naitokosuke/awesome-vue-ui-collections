<script setup lang="ts">
import { Tabs } from "@ark-ui/vue";
import type { KitTabsEmits, KitTabsProps } from "../../../workspace/kit";

defineProps<KitTabsProps>();
const emit = defineEmits<KitTabsEmits>();
</script>

<!-- Only the tab list: the workspace renders the selected view itself. -->
<template>
  <Tabs.Root :model-value @update:model-value="emit('update:modelValue', String($event))">
    <Tabs.List class="hk-tablist" :aria-label="ariaLabel">
      <Tabs.Trigger v-for="item in items" :key="item.value" class="hk-tab" :value="item.value">
        {{ item.label }}
      </Tabs.Trigger>
    </Tabs.List>
  </Tabs.Root>
</template>
