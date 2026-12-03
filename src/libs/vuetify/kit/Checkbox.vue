<script setup lang="ts">
import type { KitCheckboxEmits, KitCheckboxProps } from "../../../workspace/kit";

defineProps<KitCheckboxProps>();
const emit = defineEmits<KitCheckboxEmits>();
</script>

<template>
  <v-checkbox-btn
    :model-value
    :aria-label="ariaLabel"
    color="primary"
    density="compact"
    @update:model-value="emit('update:modelValue', !!$event)"
  />
</template>
