<script setup lang="ts">
import { OInput } from "@oruga-ui/oruga-next";
import type { KitDateInputEmits, KitDateInputProps } from "../../../workspace/kit";

defineProps<KitDateInputProps>();
const emit = defineEmits<KitDateInputEmits>();
</script>

<!-- ODatepicker's navigation needs an icon pack this site doesn't load; a native date input speaks YYYY-MM-DD. -->
<template>
  <o-input
    :model-value
    type="date"
    :aria-label="ariaLabel"
    expanded
    @update:model-value="emit('update:modelValue', String($event ?? ''))"
  />
</template>
