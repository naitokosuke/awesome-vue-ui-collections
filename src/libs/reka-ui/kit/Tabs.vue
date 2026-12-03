<script setup lang="ts">
import { TabsList, TabsRoot, TabsTrigger } from "reka-ui";
import type { KitTabsEmits, KitTabsProps } from "../../../workspace/kit";

defineProps<KitTabsProps>();
const emit = defineEmits<KitTabsEmits>();
</script>

<!-- Only the tab list: the workspace renders the selected view itself. -->
<template>
  <TabsRoot :model-value @update:model-value="emit('update:modelValue', String($event))">
    <TabsList class="hk-tablist" :aria-label="ariaLabel">
      <TabsTrigger v-for="item in items" :key="item.value" class="hk-tab" :value="item.value">
        {{ item.label }}
      </TabsTrigger>
    </TabsList>
  </TabsRoot>
</template>
