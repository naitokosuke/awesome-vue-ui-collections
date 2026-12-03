<script setup lang="ts">
import type { KitTabsEmits, KitTabsProps } from "../../../workspace/kit";

defineProps<KitTabsProps>();
const emit = defineEmits<KitTabsEmits>();
</script>

<template>
  <van-tabs
    :active="modelValue"
    :aria-label="ariaLabel"
    shrink
    @update:active="emit('update:modelValue', String($event))"
  >
    <van-tab v-for="item in items" :key="item.value" :name="item.value" :title="item.label" />
  </van-tabs>
</template>
