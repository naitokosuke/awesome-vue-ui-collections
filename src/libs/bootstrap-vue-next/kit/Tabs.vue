<script setup lang="ts">
import { BTab, BTabs } from "bootstrap-vue-next";
import type { KitTabsEmits, KitTabsProps } from "../../../workspace/kit";

const { items } = defineProps<KitTabsProps>();
const emit = defineEmits<KitTabsEmits>();
</script>

<!-- By index: BTabs' own v-model is the tab's element id, which must be unique on the page. -->
<template>
  <BTabs
    :index="items.findIndex((item) => item.value === modelValue)"
    :nav-wrapper-class="undefined"
    :aria-label="ariaLabel"
    @update:index="(index: number) => emit('update:modelValue', items[index]!.value)"
  >
    <BTab v-for="item in items" :key="item.value" :title="item.label" />
  </BTabs>
</template>
