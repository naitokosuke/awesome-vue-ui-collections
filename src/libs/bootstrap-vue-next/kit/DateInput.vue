<script setup lang="ts">
import { BFormInput } from "bootstrap-vue-next";
import type { KitDateInputEmits, KitDateInputProps } from "../../../workspace/kit";

defineProps<KitDateInputProps>();
const emit = defineEmits<KitDateInputEmits>();
</script>

<!-- BDatePicker works in @internationalized/date values; a native date input already speaks YYYY-MM-DD. -->
<template>
  <BFormInput
    :model-value
    type="date"
    :aria-label="ariaLabel"
    @update:model-value="emit('update:modelValue', String($event ?? ''))"
  />
</template>
