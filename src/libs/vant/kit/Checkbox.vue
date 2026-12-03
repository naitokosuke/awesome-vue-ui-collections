<script setup lang="ts">
import type { KitCheckboxEmits, KitCheckboxProps } from "../../../workspace/kit";

const { modelValue } = defineProps<KitCheckboxProps>();
const emit = defineEmits<KitCheckboxEmits>();
</script>

<!-- Vant's checkbox is a role="checkbox" element that only toggles on click: Space is added here. -->
<template>
  <van-checkbox
    :model-value
    :aria-label="ariaLabel"
    @update:model-value="emit('update:modelValue', $event)"
    @keydown.space.prevent="emit('update:modelValue', !modelValue)"
  />
</template>
