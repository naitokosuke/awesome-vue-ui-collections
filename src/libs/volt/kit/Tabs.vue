<script setup lang="ts">
import Tab from "../ui/Tab.vue";
import TabList from "../ui/TabList.vue";
import Tabs from "../ui/Tabs.vue";
import type { KitTabsEmits, KitTabsProps } from "../../../workspace/kit";

defineProps<KitTabsProps>();
const emit = defineEmits<KitTabsEmits>();
</script>

<template>
  <Tabs :value="modelValue" @update:value="emit('update:modelValue', String($event))">
    <TabList :aria-label="ariaLabel">
      <Tab v-for="item in items" :key="item.value" :value="item.value">{{ item.label }}</Tab>
    </TabList>
  </Tabs>
</template>
