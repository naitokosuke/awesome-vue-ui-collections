<script setup lang="ts">
import { Tabs, TabsList, TabsTab } from "@ui-sdk/vue/tabs";
import type { KitTabsEmits, KitTabsProps } from "../../../workspace/kit";

defineProps<KitTabsProps>();
const emit = defineEmits<KitTabsEmits>();
</script>

<!-- Only the tab list: the workspace renders the selected view itself. -->
<template>
  <Tabs :value="modelValue" @update:value="$event !== null && emit('update:modelValue', $event)">
    <TabsList class="hk-tablist" :aria-label="ariaLabel">
      <TabsTab v-for="item in items" :key="item.value" class="hk-tab" :value="item.value">
        {{ item.label }}
      </TabsTab>
    </TabsList>
  </Tabs>
</template>
