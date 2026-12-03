<script setup lang="ts">
import { QTab, QTabs } from "quasar";
import type { KitTabsEmits, KitTabsProps } from "../../../workspace/kit";

defineProps<KitTabsProps>();
const emit = defineEmits<KitTabsEmits>();
</script>

<template>
  <q-tabs
    :model-value
    :aria-label="ariaLabel"
    active-color="primary"
    align="left"
    dense
    indicator-color="primary"
    inline-label
    no-caps
    @update:model-value="emit('update:modelValue', String($event))"
  >
    <q-tab v-for="item in items" :key="item.value" :name="item.value" :label="item.label" />
  </q-tabs>
</template>
