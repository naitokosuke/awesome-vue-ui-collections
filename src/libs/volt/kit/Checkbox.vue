<script setup lang="ts">
import Checkbox from "../ui/Checkbox.vue";
import type { KitCheckboxEmits, KitCheckboxProps } from "../../../workspace/kit";

defineProps<KitCheckboxProps>();
const emit = defineEmits<KitCheckboxEmits>();
</script>

<template>
  <Checkbox :model-value binary :aria-label="ariaLabel" @update:model-value="emit('update:modelValue', $event)" />
</template>
