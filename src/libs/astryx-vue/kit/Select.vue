<script setup lang="ts">
import { Selector } from "@astryx-vue/core/Selector";
import type { KitSelectEmits, KitSelectProps } from "../../../workspace/kit";

defineProps<KitSelectProps>();
const emit = defineEmits<KitSelectEmits>();
</script>

<!-- Its listbox is teleported to <body>; index.ts moves it into the overlay host. -->
<template>
  <Selector
    :model-value
    :options
    :label="ariaLabel"
    is-label-hidden
    @update:model-value="emit('update:modelValue', String($event ?? ''))"
  />
</template>
