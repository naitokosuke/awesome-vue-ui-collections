<script setup lang="ts">
import { BFormInput } from "bootstrap-vue-next";
import type { KitTextInputEmits, KitTextInputProps } from "../../../workspace/kit";

defineProps<KitTextInputProps>();
const emit = defineEmits<KitTextInputEmits>();
</script>

<template>
  <BFormInput
    :model-value
    :placeholder
    :aria-label="ariaLabel"
    @update:model-value="emit('update:modelValue', String($event))"
    @keydown.enter="emit('submit')"
  />
</template>
