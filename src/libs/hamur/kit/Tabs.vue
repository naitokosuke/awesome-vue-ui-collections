<script setup lang="ts">
import { Tabs } from "@hamur/ui-vue/tabs";
import type { KitTabsEmits, KitTabsProps } from "../../kit";

defineProps<KitTabsProps>();
const emit = defineEmits<KitTabsEmits>();
</script>

<!-- Only the tab list: the workspace renders the selected view itself. -->
<template>
  <Tabs.Root :value="modelValue" @value-change="emit('update:modelValue', String($event))">
    <Tabs.List class="hk-tablist" :aria-label="ariaLabel">
      <Tabs.Tab v-for="item in items" :key="item.value" class="hk-tab" :value="item.value">
        {{ item.label }}
      </Tabs.Tab>
    </Tabs.List>
  </Tabs.Root>
</template>
