<script setup lang="ts">
import type { KitTabsEmits, KitTabsProps } from "../../../workspace/kit";

defineProps<KitTabsProps>();
const emit = defineEmits<KitTabsEmits>();
</script>

<template>
  <el-tabs :model-value :aria-label="ariaLabel" @update:model-value="emit('update:modelValue', String($event))">
    <el-tab-pane v-for="item in items" :key="item.value" :name="item.value" :label="item.label" />
  </el-tabs>
</template>
