<script setup lang="ts">
import type { KitDateInputEmits, KitDateInputProps } from "../../../workspace/kit";

defineProps<KitDateInputProps>();
const emit = defineEmits<KitDateInputEmits>();
</script>

<!-- VDateInput is still in Vuetify's labs; a VTextField with a native date input is the stable way. -->
<template>
  <v-text-field
    :model-value
    type="date"
    :aria-label="ariaLabel"
    density="compact"
    hide-details
    variant="outlined"
    @update:model-value="emit('update:modelValue', $event)"
  />
</template>
