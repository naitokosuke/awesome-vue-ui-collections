<script setup lang="ts">
import type { KitDateInputEmits, KitDateInputProps } from "../../../workspace/kit";
import { vControlLabel } from "./controlLabel";

defineProps<KitDateInputProps>();
const emit = defineEmits<KitDateInputEmits>();
</script>

<!-- Its picker opens in a var-menu, which ../index.ts teleports into the overlay host. -->
<template>
  <var-date-input
    v-control-label="ariaLabel"
    :model-value
    clearable
    size="small"
    value-format="YYYY-MM-DD"
    variant="outlined"
    @update:model-value="emit('update:modelValue', String($event ?? ''))"
  />
</template>
