<script setup lang="ts">
import InputText from "../ui/InputText.vue";
import type { KitDateInputEmits, KitDateInputProps } from "../../../workspace/kit";

defineProps<KitDateInputProps>();
const emit = defineEmits<KitDateInputEmits>();
</script>

<!-- Volt's DatePicker works on Date values and needs a dozen more vendored parts; InputText with a native date input keeps "YYYY-MM-DD". -->
<template>
  <InputText
    :model-value
    type="date"
    :aria-label="ariaLabel"
    fluid
    @update:model-value="emit('update:modelValue', $event ?? '')"
  />
</template>
